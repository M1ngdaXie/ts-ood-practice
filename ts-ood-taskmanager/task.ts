export class Task {
  id: string;
  priority: "high" | "medium" | "low";
  status: "pending" | "running" | "success" | "failed" | "retrying";
  maxRetry: number;
  retryCount: number = 0;
  timeoutMs: number;
  content: string;
  constructor(id : string, priority : "high" | "low" | "medium", maxRetry : number, content : string, timeout : number) {
    this.id = id;
    this.priority = priority;
    this.status = "pending";
    this.content = content;
    this.maxRetry = maxRetry;
    this.timeoutMs = timeout;
  }
}
