import { RunForm } from "./components/run-form";

export default function HomePage() {
  return (
    <main>
      <h1>Codex Web (Next.js)</h1>
      <p>
        This is a web application wrapper around Codex CLI. It lets you submit a prompt from the
        browser and executes the local <code>codex exec</code> command server-side.
      </p>
      <RunForm />
    </main>
  );
}
