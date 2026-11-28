import { resolve } from "node:path";
import { TaskStore, TaskValidationError, TaskNotFoundError } from "./taskStore";

export const usage = `Task Tracker CLI

Usage:
  todo add "<task title>"
  todo list
  todo complete <task-id>
  todo delete <task-id>
  todo help

Examples:
  npm run todo -- add "Write documentation"
  npm run todo -- list
  npm run todo -- complete 1
`;

export function formatTasks(tasks: Awaited<ReturnType<TaskStore["list"]>>): string {
  if (tasks.length === 0) {
    return "No tasks found.";
  }
  return tasks
    .map((task) => `${task.id}. [${task.completed ? "x" : " "}] ${task.title}`)
    .join("\n");
}

export async function runCli(
  args: string[],
  store: TaskStore,
  output: (message: string) => void = console.log,
): Promise<number> {
  const [command, ...values] = args;

  try {
    switch (command) {
      case "add": {
        const title = values.join(" ").trim();
        if (!title) {
          throw new TaskValidationError("Task title cannot be empty.");
        }
        const task = await store.add(title);
        output(`Added task ${task.id}: ${task.title}`);
        return 0;
      }
      case "list": {
        output(formatTasks(await store.list()));
        return 0;
      }
      case "complete": {
        const task = await store.complete(parseTaskId(values[0]));
        output(`Completed task ${task.id}: ${task.title}`);
        return 0;
      }
      case "delete": {
        const task = await store.delete(parseTaskId(values[0]));
        output(`Deleted task ${task.id}: ${task.title}`);
        return 0;
      }
      case "help":
      case undefined:
        output(usage);
        return 0;
      default:
        output(`Unknown command: ${command}\n\n${usage}`);
        return 1;
    }
  } catch (error: unknown) {
    if (error instanceof TaskValidationError || error instanceof TaskNotFoundError) {
      output(`Error: ${error.message}`);
    } else if (error instanceof SyntaxError) {
      output("Error: The task data file contains invalid JSON.");
    } else {
      output(`Error: ${error instanceof Error ? error.message : "Unexpected failure."}`);
    }
    return 1;
  }
}

function parseTaskId(rawId: string | undefined): number {
  if (!rawId || !/^\d+$/.test(rawId)) {
    throw new TaskValidationError("Task ID must be a positive integer.");
  }
  return Number(rawId);
}

if (require.main === module) {
  const dataFile = resolve(process.cwd(), "tasks.json");
  runCli(process.argv.slice(2), new TaskStore(dataFile)).then((exitCode) => {
    process.exitCode = exitCode;
  });
}
