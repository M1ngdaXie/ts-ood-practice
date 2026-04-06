// 用法大概长这样，你来实现里面的东西：

import { EventBus, EventMap } from "./eventBus";

// const bus = new EventBus();

// // 日志模块：监听所有工具调用
// bus.on("tool:call", (data) => {
//   console.log(`[LOG] 工具被调用: ${data.toolName}`);
// });

// // 权限模块：也监听工具调用，做拦截
// bus.on("tool:call", (data) => {
//     if(!data.level) return;
//   if (data.level > 2) console.log(`[WARN] 高权限工具: ${data.toolName}`);
// });

// // 通知模块：监听任务完成
// bus.on("task:done", (data) => {
//   console.log(`[NOTIFY] 任务完成: ${data.result}`);
// });

// // Agent 执行过程中发出事件
// bus.emit("tool:call", {level: 3 , toolName: "shell"});
// bus.emit("task:done", { result: "文件已创建" });

// bus.emit(("tool:use"), {level : 2, toolName:"bashTool"});


const bus = new EventBus<EventMap>();

bus.on("tool:done", (data) => {
  console.log(data.output); // "完成" ✅
});

bus.emit("tool:done", { output: "完成", success: true });  // ✅

