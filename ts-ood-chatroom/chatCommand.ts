import { ChatRoom } from "./room";

// 指令接口
interface ChatCommand {
  execute(userId: string, args: string[]): void;
}

// /nick 新名字 —— 改昵称
class Nick implements ChatCommand{
  constructor(private room : ChatRoom) {
    
  }
    execute(userId: string, args: string[]): void {
      if(!args[0]) return;
      this.room.renameUser(userId, args[0]);
    }
}
// /list —— 查看在线用户
class List implements ChatCommand {
  constructor(private room: ChatRoom) {}
  execute(userId: string, args: string[]): void {
    const users = this.room.getOnlineUsers();
    const names = users.map((u) => u.nickname).join(", ");
    const user = this.room.getUser(userId);
    user?.socket.write(`在线用户: ${names}\n`);
  }
}

class Quit implements ChatCommand {
  constructor(private room: ChatRoom) {}
  execute(userId: string, args: string[]): void {
    const user = this.room.getUser(userId);
    this.room.leave(userId);
    user?.socket.end(); // 关闭连接
  }
}
export { ChatCommand, List, Nick, Quit };

