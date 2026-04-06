
// 这里的 T 就是你的 EventMap
interface IEventBus<T> {
  on<K extends keyof T>(event: K, callback: (data: T[K]) => void): void;
  emit<K extends keyof T>(event: K, data: T[K]): void; // 注意：emit 应该是发数据，不是发 callback
  off<K extends keyof T>(event: K, callback: (data: T[K]) => void): void;
}
type data = {
  level?: number;
  result?: string;
  toolName?: string;
};
type EventMap = {
  "tool:done": { output: string; success: boolean };
  "auth:denied": { user: string; reason: string };
};

type Callback = (something: any) => void;

class EventBus<T = Record<string, any>> implements IEventBus<T> {
  private events: Map<keyof T, Array<(data: any) => void>> = new Map();

  on<K extends keyof T>(event: K, callback: (data: T[K]) => void): void {
    if (!this.events.has(event)) {
      this.events.set(event, []); // 第一次注册，先创建空数组
    }
    this.events.get(event)!.push(callback); // 往数组里加
  }

  emit<K extends keyof T>(event: K, data: T[K]): void {
    if (!this.events.has(event)) return;
    const funcs = this.events.get(event);
    funcs?.forEach((fn) => fn(data)); // 把数据传给每个监听者
  }

  off<K extends keyof T>(event: K, callback: (data: T[K]) => void): void {
    const funcs = this.events.get(event);
    if (!funcs) return;

    const index = funcs.indexOf(callback as any);
    if (index !== -1) {
      funcs.splice(index, 1);
    }
  }
}

export { EventBus, EventMap };

