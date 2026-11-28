import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

export interface Task {
  id: number;
  title: string;
  completed: boolean;
  createdAt: string;
}

export class TaskValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "TaskValidationError";
  }
}

export class TaskNotFoundError extends Error {
  constructor(id: number) {
    super(`Task with ID ${id} was not found.`);
    this.name = "TaskNotFoundError";
  }
}

export class TaskStore {
  constructor(private readonly filePath: string) {}

  async list(): Promise<Task[]> {
    return this.read();
  }

  async add(title: string): Promise<Task> {
    const normalizedTitle = title.trim();
    if (!normalizedTitle) {
      throw new TaskValidationError("Task title cannot be empty.");
    }

    const tasks = await this.read();
    const task: Task = {
      id: tasks.reduce((largest, item) => Math.max(largest, item.id), 0) + 1,
      title: normalizedTitle,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    tasks.push(task);
    await this.save(tasks);
    return task;
  }

  async complete(id: number): Promise<Task> {
    this.validateId(id);
    const tasks = await this.read();
    const task = tasks.find((item) => item.id === id);
    if (!task) {
      throw new TaskNotFoundError(id);
    }
    task.completed = true;
    await this.save(tasks);
    return task;
  }

  async delete(id: number): Promise<Task> {
    this.validateId(id);
    const tasks = await this.read();
    const index = tasks.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new TaskNotFoundError(id);
    }
    const [deleted] = tasks.splice(index, 1);
    await this.save(tasks);
    return deleted;
  }

  private validateId(id: number): void {
    if (!Number.isInteger(id) || id <= 0) {
      throw new TaskValidationError("Task ID must be a positive integer.");
    }
  }

  private async read(): Promise<Task[]> {
    try {
      const content = await readFile(this.filePath, "utf8");
      const parsed: unknown = JSON.parse(content);
      if (!Array.isArray(parsed)) {
        throw new Error("Task data file must contain a JSON array.");
      }
      return parsed as Task[];
    } catch (error: unknown) {
      if (
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        error.code === "ENOENT"
      ) {
        return [];
      }
      throw error;
    }
  }

  private async save(tasks: Task[]): Promise<void> {
    await mkdir(dirname(this.filePath), { recursive: true });
    await writeFile(this.filePath, JSON.stringify(tasks, null, 2), "utf8");
  }
}
