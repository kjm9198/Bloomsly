import { loadPyodide } from "pyodide";

let pyodide: Awaited<ReturnType<typeof loadPyodide>> | null = null;
let isReady = false;

const initPyodide = async () => {
  if (pyodide) return;

  const pyodideOptions = {
    indexURL: "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/",
    stdout: (message: string) => {
      self.postMessage({ type: "stdout", message });
    },
    stderr: (message: string) => {
      self.postMessage({ type: "stderr", message });
    },
  } as unknown as Parameters<typeof loadPyodide>[0];

  pyodide = await loadPyodide(pyodideOptions);
  isReady = true;
  self.postMessage({ type: "ready" });
};

self.onmessage = async (event: MessageEvent) => {
  const { type, code } = event.data as { type: string; code?: string };

  if (type === "init") {
    await initPyodide();
    return;
  }

  if (type === "run") {
    try {
      if (!isReady) {
        await initPyodide();
      }
      if (!pyodide) return;
      await pyodide.runPythonAsync(code || "");
      self.postMessage({ type: "done" });
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      self.postMessage({ type: "error", message });
    }
  }
};

export {};