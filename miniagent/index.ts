import { EventBus } from "../ts-ood-eventbus/eventBus";
import { CommandFactory } from "./commandFactory";
import { AuthMiddleware, LogMiddleware, RouterMiddleware } from "./middleware";
import { Message } from './type';


const factory = new CommandFactory();
const bus = new EventBus();
const log = new LogMiddleware();
const auth = new AuthMiddleware();
const router = new RouterMiddleware(factory, bus);
bus.on("shell", (data) => {
  console.log(`[EVENT] 工具执行完毕:`, data.output);
});
// 在外面串链子
log.setNext(auth).setNext(router);
const msg: Message = {
  user : "Mingda",
  toolName: "shell",
  permissionLevel : 3,
  content : "Test Mode",
};
// 从头开始走
log.handle(msg);
