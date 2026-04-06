import { EventBus } from "../ts-ood-eventbus/eventBus";
import { CommandFactory } from "./commandFactory";
import { Message, Result } from "./type";

abstract class Middleware {
  private next: Middleware | null = null;

  setNext(middleware: Middleware): Middleware {
    this.next = middleware;
    return middleware; // 方便链式调用
  }

  handle(msg: Message): Result | null {
    const result = this.process(msg);
    // 如果自己返回了结果（比如拦截了），就不传了
    if (result) return result;
    // 否则传给下一个
    if (this.next) return this.next.handle(msg);
    return null;
  }
  abstract process(msg: Message): Result | null;
}

// 你来实现三个具体中间件：
class LogMiddleware extends Middleware {
  process(msg: Message): Result | null {
    console.log(
      `[LOG] 用户: ${msg.user}, 工具: ${msg.toolName}, 权限: ${msg.permissionLevel}`,
    );
    return null;
  }
}
class AuthMiddleware extends Middleware {
  private requiredLevel: number;

  constructor(requiredLevel: number = 2) {
    super();
    this.requiredLevel = requiredLevel;
  }

  process(msg: Message): Result | null {
    if (msg.permissionLevel < this.requiredLevel) {
      console.log(
        `[AUTH] 权限不足: ${msg.user} 只有 ${msg.permissionLevel} 级`,
      );
      return { success: false, output: "权限不足，拒绝执行" }; // 拦截
    }
    console.log(`[AUTH] 权限通过: ${msg.user}`);
    return null; // 放行
  }
}

class RouterMiddleware extends Middleware {
  private factory: CommandFactory;
  private eventBus: EventBus;
  constructor(factory: CommandFactory, eventBus: EventBus) {
    super();
    this.eventBus = eventBus;
    this.factory =  factory;
  }
  process(msg: Message): Result | null {
    const command = this.factory.create(msg.toolName);
    const result = command.execute();
    console.log("准备 emit"); 
    this.eventBus.emit("shell", result);
    return result;
  }
}

export { AuthMiddleware, LogMiddleware, RouterMiddleware };
