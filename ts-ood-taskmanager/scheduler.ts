import { Task } from "./task";
import { TaskQueue } from "./taskqueue";
import { TaskWorker } from "./worker";

class TaskScheduler {
  maxWorkers: number;
  private tasks: TaskQueue;
  private workerPool: Map<string, TaskWorker> = new Map();
  constructor(maxWorkers: number) {
    this.maxWorkers = maxWorkers;
    this.tasks = new TaskQueue();
    for (let i = 0; i < maxWorkers; i++) {
      const w = new TaskWorker(`worker-${i}`);
      this.workerPool.set(w.id, w);
    }
  }

  submit(task: Task) {
    this.tasks.acceptTask(task);
    this.schedule();
  }

  private schedule() {
    while (true) {
      // 1. 先看有没有空闲工人
      const worker = this.getIdleWorker();
      if (!worker) break; // 没工人了，仓库里的货先留着，别动

      // 2. 有工人的情况下，再去拿任务
      const task = this.tasks.dequeue();
      if (!task) break; // 仓库空了，下班

      const currentTask = task; // 依然建议用 const 锁定闭包

      worker.execute(currentTask, () => {
        if (currentTask.status === "retrying") {
          this.tasks.acceptTask(currentTask);
        }
        this.schedule();
      });
    }
  }
  private getIdleWorker(): TaskWorker | null {
    for (const worker of this.workerPool.values()) {
      if (worker.state === "idle") return worker;
    }
    return null;
  }
}

export { TaskScheduler };
