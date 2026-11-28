import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  TaskNotFoundError,
  TaskStore,
  TaskValidationError,
} from "../src/taskStore";
import { formatTasks, runCli, usage } from "../src/cli";

describe("TaskStore", () => {
  let directory: string;
  let dataFile: string;
  let store: TaskStore;

  beforeEach(async () => {
    directory = await mkdtemp(join(tmpdir(), "task-tracker-"));
    dataFile = join(directory, "tasks.json");
    store = new TaskStore(dataFile);
  });

  afterEach(async () => {
    await rm(directory, { recursive: true, force: true });
  });

  test("successfully adds a task", async () => {
    const task = await store.add("  Buy groceries  ");

    expect(task).toMatchObject({
      id: 1,
      title: "Buy groceries",
      completed: false,
    });
  });

  test("rejects an empty task", async () => {
    await expect(store.add("   ")).rejects.toBeInstanceOf(TaskValidationError);
  });

  test("displays the task list", async () => {
    await store.add("Read a chapter");

    expect(formatTasks(await store.list())).toBe(
      "1. [ ] Read a chapter",
    );
  });

  test("marks an existing task as completed", async () => {
    const task = await store.add("Send the report");
    const completed = await store.complete(task.id);

    expect(completed.completed).toBe(true);
  });

  test("handles an unknown task ID", async () => {
    await expect(store.complete(999)).rejects.toBeInstanceOf(TaskNotFoundError);
  });

  test("deletes an existing task", async () => {
    const task = await store.add("Remove this task");
    const deleted = await store.delete(task.id);

    expect(deleted.id).toBe(task.id);
    expect(await store.list()).toEqual([]);
  });

  test("handles deletion of an unknown task", async () => {
    await expect(store.delete(999)).rejects.toBeInstanceOf(TaskNotFoundError);
  });

  test("persists and reads tasks from the JSON file", async () => {
    await store.add("Persist me");

    const content = await readFile(dataFile, "utf8");
    expect(JSON.parse(content)).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ id: 1, title: "Persist me", completed: false }),
      ]),
    );

    const reloadedStore = new TaskStore(dataFile);
    expect(await reloadedStore.list()).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ id: 1, title: "Persist me", completed: false }),
      ]),
    );
  });

  test("CLI rejects an unknown command and returns a failure code", async () => {
    const output: string[] = [];

    const exitCode = await runCli(["unknown"], store, (message) => output.push(message));

    expect(exitCode).toBe(1);
    expect(output.join("\n")).toContain("Unknown command");
  });

  test("CLI help contains useful usage instructions", async () => {
    const output: string[] = [];

    const exitCode = await runCli(["help"], store, (message) => output.push(message));

    expect(exitCode).toBe(0);
    expect(output.join("\n")).toBe(usage);
  });
});
