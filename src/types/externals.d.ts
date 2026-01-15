declare module "pyodide" {
  export function loadPyodide(options?: {
    indexURL?: string;
    stdout?: (message: string) => void;
    stderr?: (message: string) => void;
  }): Promise<any>;
}

declare module "@monaco-editor/react" {
  import * as React from "react";

  export type Monaco = any;

  interface EditorProps {
    height?: string | number;
    width?: string | number;
    value?: string;
    defaultLanguage?: string;
    theme?: string;
    options?: Record<string, unknown>;
    onChange?: (value: string | undefined) => void;
    beforeMount?: (monaco: Monaco) => void;
    onMount?: (editor: any, monaco: Monaco) => void;
  }

  const Editor: React.FC<EditorProps>;
  export default Editor;
}
