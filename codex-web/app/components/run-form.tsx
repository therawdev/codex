"use client";

import { FormEvent, useState } from "react";

type RunResult = {
  command: string;
  stdout: string;
  stderr: string;
  exitCode: number;
};

export function RunForm() {
  const [prompt, setPrompt] = useState("Explain what this repository does in 3 bullets.");
  const [workingDirectory, setWorkingDirectory] = useState(".");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<RunResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    setResult(null);

    const response = await fetch("/api/run", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ prompt, workingDirectory })
    });

    const payload = (await response.json()) as RunResult | { error: string };
    if (!response.ok) {
      setError("error" in payload ? payload.error : "Unknown error");
      setBusy(false);
      return;
    }

    setResult(payload as RunResult);
    setBusy(false);
  }

  return (
    <form className="card" onSubmit={onSubmit} style={{ display: "grid", gap: "0.75rem" }}>
      <label>
        Prompt
        <textarea
          rows={6}
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          placeholder="Ask Codex to do something"
          required
        />
      </label>

      <label>
        Working directory
        <input
          value={workingDirectory}
          onChange={(event) => setWorkingDirectory(event.target.value)}
          placeholder="."
        />
      </label>

      <button type="submit" disabled={busy}>
        {busy ? "Running…" : "Run Codex"}
      </button>

      <small>
        This starter calls the local <code>codex</code> binary through a Next.js API route.
      </small>

      {error ? <pre>{error}</pre> : null}
      {result ? (
        <>
          <small>Command: {result.command}</small>
          {result.stdout ? <pre>{result.stdout}</pre> : null}
          {result.stderr ? <pre>{result.stderr}</pre> : null}
          <small>Exit code: {result.exitCode}</small>
        </>
      ) : null}
    </form>
  );
}
