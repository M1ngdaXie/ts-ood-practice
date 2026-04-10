import { Task } from "./task";

export class TaskQueue {
  private high: Task[] = [];
  private medium: Task[] = [];
  private low: Task[] = [];
  constructor() {}
  public acceptTask(task: Task) {
    switch (task.priority) {
      case "high":
        this.high.push(task);
        break;
      case "medium":
        this.medium.push(task);
        break;
      case "low":
        this.low.push(task);
        break;
    }
  }
  public dequeue(): Task | undefined {
    if (this.high.length) return this.high.shift();
    if (this.medium.length) return this.medium.shift();
    return this.low.shift();
  }
}
