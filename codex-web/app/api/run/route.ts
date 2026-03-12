import { execFile } from "node:child_process";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

type RunRequest = {
  prompt: string;
  workingDirectory?: string;
};

export async function POST(request: Request): Promise<Response> {
  let body: RunRequest;
  try {
    body = (await request.json()) as RunRequest;
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body.prompt?.trim()) {
    return Response.json({ error: "Prompt is required." }, { status: 400 });
  }

  const cwd = body.workingDirectory?.trim() || process.cwd();

  try {
    const command = "codex";
    const args = ["exec", body.prompt];
    const { stdout, stderr } = await execFileAsync(command, args, { cwd, timeout: 60_000 });

    return Response.json({
      command: `${command} ${args.join(" ")}`,
      stdout,
      stderr,
      exitCode: 0
    });
  } catch (error) {
    const err = error as NodeJS.ErrnoException & {
      stdout?: string;
      stderr?: string;
      code?: string | number;
    };

    return Response.json(
      {
        error: `Failed to execute Codex: ${String(err.message || err)}`,
        stdout: err.stdout ?? "",
        stderr: err.stderr ?? "",
        exitCode: typeof err.code === "number" ? err.code : 1
      },
      { status: 500 }
    );
  }
}
