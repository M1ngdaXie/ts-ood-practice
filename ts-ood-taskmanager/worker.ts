import { Task } from "./task";

export class TaskWorker {
  id: string;
  state: "idle" | "busy";
  currentTask: Task | null;
  constructor(id: string) {
    this.id = id;
    this.state = "idle";
    this.currentTask = null;
  }
  async execute(task: Task, onDone: () => void): Promise<void> {
    this.state = "busy";
    this.currentTask = task;

    let timerId: any;

    const timeoutPromise = new Promise((_, reject) => {
      timerId = setTimeout(() => reject(new Error("Timeout")), task.timeoutMs);
    });

    const taskPromise = this.delay(2000);

    try {
      await Promise.race([taskPromise, timeoutPromise]);
      console.log(`✅ 任务 ${task.id} 成功`);
      task.status = "success";
    } catch (error: any) {
      console.log(`❌ 任务 ${task.id} 失败:`, error.message);
      task.retryCount++;
      if (task.retryCount >= task.maxRetry) {
        task.status = "failed";
      }else{
      task.status = "retrying";
      }
    } finally {
      clearTimeout(timerId);
      this.state = "idle";
      this.currentTask = null;
      onDone();
    }
  }

  private delay(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}