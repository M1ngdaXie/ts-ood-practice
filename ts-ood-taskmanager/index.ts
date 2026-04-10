import { TaskScheduler } from "./scheduler";
import { Task } from "./task";


// 1. 初始化调度器，设置 2 个工人
const scheduler = new TaskScheduler(2);

// 2. 创建测试任务
const task1 = new Task("T1-Fast", "low", 2, "任务1内容", 3000);   // 3秒超时 > 2秒执行 = 应该成功
const task2 = new Task("T2-Slow", "low", 5, "任务2内容", 1000);  // 1秒超时 < 2秒执行 = 应该超时重试
const task3 = new Task("T3-Urgent", "high", 1, "任务3内容", 3000); // 高优先级，应该先被处理

// 3. 提交任务
console.log("🚀 开始提交任务...");
scheduler.submit(task1);
scheduler.submit(task2);
scheduler.submit(task3);