"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Editor from "@monaco-editor/react";
import { Cpu, Play, Square, Terminal as TerminalIcon, Trash2 } from "lucide-react";

type ConsoleLine = {
  value: string;
  type: "info" | "error" | "success";
};

type MonacoLike = {
  editor: {
    defineTheme: (name: string, theme: unknown) => void;
    setTheme: (name: string) => void;
  };
};

const STORAGE_KEY = "sproutsly-neural-sandbox-code";

export default function SproutENeuralPlayground() {
  const workerRef = useRef<Worker | null>(null);
  const [code, setCode] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return saved;
    }
    return "# Welcome to the Neural Sandbox\n# Runs on YOUR device via WebAssembly (no server compute)\n\nprint('Initializing System...')\n\ndef hello_world():\n    return 'Hello from Sprout-E!'\n\nprint(hello_world())\n";
  });
  const [output, setOutput] = useState<ConsoleLine[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [isPyodideReady, setIsPyodideReady] = useState(false);
  const [isFullStackRequested, setIsFullStackRequested] = useState(false);

  const editorThemeName = useMemo(() => "sproutly-obsidian", []);

  const pushOutput = useCallback((value: string, type: ConsoleLine["type"]) => {
    const lines = value.split(/\r?\n/).filter(Boolean);
    setOutput((prev) => [...prev, ...lines.map((line) => ({ value: line, type }))].slice(-200));
  }, []);

  const handleEditorMount = useCallback((_: unknown, monaco: MonacoLike) => {
    monaco.editor.defineTheme(editorThemeName, {
      base: "vs-dark",
      inherit: true,
      rules: [
        { token: "comment", foreground: "64748b", fontStyle: "italic" },
        { token: "keyword", foreground: "818cf8" },
        { token: "string", foreground: "34d399" },
      ],
      colors: {
        "editor.background": "#020617",
        "editor.lineHighlightBackground": "#1e1b4b",
        "editor.lineHighlightBorder": "#6366f1",
        "editorCursor.foreground": "#c7d2fe",
        "editor.selectionBackground": "#312e81",
        "editorIndentGuide.background": "#1f2937",
      },
    });
    monaco.editor.setTheme(editorThemeName);
  }, [editorThemeName]);

  const createWorker = useCallback(() => {
    if (workerRef.current) {
      workerRef.current.terminate();
    }

    const worker = new Worker(new URL("../../workers/pyodide-worker", import.meta.url), { type: "module" });
    worker.onmessage = (event) => {
      const { type, message } = event.data as { type: string; message?: string };

      if (type === "ready") {
        setIsPyodideReady(true);
        pushOutput("[SYSTEM]: Python runtime loaded (WASM)", "success");
        return;
      }

      if (type === "stdout") {
        pushOutput(message || "", "success");
        return;
      }

      if (type === "stderr" || type === "error") {
        pushOutput(`[ERROR]: ${message || "Execution error"}`, "error");
        setIsRunning(false);
        return;
      }

      if (type === "done") {
        pushOutput("[SYSTEM]: Execution complete.", "info");
        setIsRunning(false);
      }
    };

    worker.postMessage({ type: "init" });
    workerRef.current = worker;
  }, [pushOutput]);

  useEffect(() => {
    createWorker();
    return () => {
      workerRef.current?.terminate();
    };
  }, [createWorker]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const timeout = setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, code);
    }, 200);
    return () => clearTimeout(timeout);
  }, [code]);

  const runCode = () => {
    if (!isPyodideReady || !workerRef.current) return;
    setIsRunning(true);
    pushOutput("> EXECUTING SCRIPT...", "info");
    workerRef.current.postMessage({ type: "run", code });
  };

  const terminateExecution = () => {
    workerRef.current?.terminate();
    workerRef.current = null;
    setIsRunning(false);
    setIsPyodideReady(false);
    pushOutput("[SYSTEM]: Execution terminated.", "error");
    createWorker();
  };

  const clearConsole = () => setOutput([]);

  return (
    <div className="flex flex-col h-screen w-full bg-[#020617] text-slate-100 overflow-hidden">
      {/* Top System Header */}
      <div className="h-14 border-b border-white/10 flex items-center justify-between px-6 bg-black/40">
        <div className="flex items-center gap-4">
          <div className="p-1.5 bg-indigo-500/20 border border-indigo-500/40">
            <Cpu className="w-4 h-4 text-indigo-400" />
          </div>
          <div>
            <h1 className="text-[10px] font-black tracking-[0.3em] text-indigo-500 uppercase">Neural Sandbox</h1>
            <h2 className="text-sm font-bold tracking-tight">PYTHON_COMPILER_V1</h2>
            <p className="text-[10px] text-slate-500 font-mono">Runs on your PC via WASM · Zero server compute</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 text-[9px] font-mono text-slate-400">
            <span className={isPyodideReady ? "text-emerald-500" : "text-amber-500"}>●</span>
            {isPyodideReady ? "WASM_STABLE" : "LOADING_RUNTIME..."}
          </div>

          <button
            onClick={isRunning ? terminateExecution : runCode}
            disabled={!isPyodideReady}
            className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 disabled:opacity-50 px-6 py-1.5 text-xs font-bold uppercase tracking-tighter transition-all shadow-[0_0_20px_rgba(99,102,241,0.35)]"
          >
            {isRunning ? <Square className="w-3 h-3 fill-current" /> : <Play className="w-3 h-3 fill-current" />}
            {isRunning ? "Running" : "Execute"}
          </button>
        </div>
      </div>

      {/* Main Split Editor */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
        <div className="lg:col-span-8 border-r border-white/10">
          <Editor
            height="100%"
            theme={editorThemeName}
            defaultLanguage="python"
            value={code}
            onChange={(value: string | undefined) => setCode(value || "")}
            onMount={handleEditorMount}
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              fontFamily: "'JetBrains Mono', monospace",
              renderLineHighlight: "all",
              lineNumbersMinChars: 3,
              scrollbar: { verticalScrollbarSize: 6, horizontalScrollbarSize: 6 },
              lineNumbers: "on",
              glyphMargin: false,
              folding: true,
              lineDecorationsWidth: 10,
              padding: { top: 20 },
            }}
          />
        </div>
        <div className="lg:col-span-4 flex flex-col bg-[#000000]">
          <div className="p-3 border-b border-white/5 flex justify-between items-center">
            <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              <TerminalIcon size={12} /> System Output
            </div>
            <button onClick={clearConsole} className="text-slate-600 hover:text-white transition-colors">
              <Trash2 size={12} />
            </button>
          </div>

          <div className="flex-1 p-4 font-mono text-xs overflow-y-auto space-y-2">
            {output.length === 0 && <div className="text-emerald-400/80">Awaiting execution...</div>}
            {output.map((line, index) => (
              <div key={`${line.type}-${index}`} className={line.type === "error" ? "text-red-400" : line.type === "success" ? "text-emerald-400" : "text-slate-300"}>
                <span className="text-slate-700 mr-2">[{index}]</span>
                {line.value}
              </div>
            ))}
            {isRunning && <div className="animate-pulse text-indigo-400">_EXECUTING_DATA_STREAM...</div>}
          </div>

          <div className="border-t border-white/10 bg-[#020617] p-4">
            <p className="text-[10px] uppercase tracking-widest text-slate-500 mb-2">Deployment Preview</p>
            <p className="text-xs text-slate-400">
              Local servers run through a virtualized Neural Link. To host full-stack apps in-browser, switch to WebContainer mode.
            </p>
            <button
              onClick={() => setIsFullStackRequested(true)}
              className="mt-3 w-full border border-indigo-500/40 bg-indigo-500/10 hover:bg-indigo-500/20 text-[10px] font-bold uppercase tracking-widest py-2"
            >
              Switch to Full-Stack Mode
            </button>
            {isFullStackRequested && (
              <p className="mt-2 text-[10px] text-emerald-400">
                Full-stack mode is staged. WebContainer integration will run entirely in your browser.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Footer Status */}
      <div className="h-8 border-t border-white/10 bg-black/60 px-6 flex items-center justify-between text-[9px] font-mono text-slate-500">
        <div className="flex gap-6">
          <span>LOCALE: EN-US</span>
          <span>COMPUTE: LOCALHOST_WASM</span>
        </div>
        <div className="flex gap-4">
          <span className="text-indigo-500/50">BUILD: 2026.01.15</span>
          <span className="text-emerald-500/50 underline cursor-pointer">DOCUMENTATION</span>
        </div>
      </div>
      <div className="h-8 border-t border-white/5 bg-[#020617] px-6 flex items-center justify-between text-[9px] font-mono text-slate-500">
        <span>Sprout-E Neural Link · Uptime: 99.9%</span>
        <span>Buffer: Nominal · Sector: Alpha</span>
      </div>
    </div>
  );
}
