import { CommandFactory } from "./commandFactory";
import { User } from "./type";

class ChatRoom {
  private users: Map<string, User> = new Map();
  private commands: CommandFactory;
  constructor() {
    this.commands = new CommandFactory(this);
  }
  join(user: User): void {
    if (this.users.has(user.id)) return;
    this.users.set(user.id, user); // 先加入
    this.broadcast(`${user.nickname} 加入了聊天室`); // 再广播
  }
  leave(id: string): void {
    const user = this.users.get(id);
    if (!user) return;
    this.users.delete(id);
    this.broadcast(`${user.nickname} 离开了聊天室`);
  }
  broadcast(message: string, excludeId?: string): void {
    for (const [id, user] of this.users) {
      if (id !== excludeId) {
        user.socket.write(message + "\n");
      }
    }
  }
  handleMessage(id: string, raw: string): void {
    if (raw.startsWith("/")) {
      const parts = raw.slice(1).split(" ");
      const command = parts[0];
      const args = parts.slice(1);
      const cms = this.commands.create(command);
      cms.execute(id, args);
    } else {
      const user = this.users.get(id);
      if (!user) return;
      this.broadcast(`${user.nickname}: ${raw}`, id); // 排除自己
    }
  }
  public getUser(id: string): User | undefined{
    const user = this.users.get(id);
    if (!user) return;
    return user;
  }
  public renameUser(id: string, newName: string): void{
    const user = this.getUser(id);
    if(!user) return;
    if(newName === user.nickname) return;
    const msg = (`${user.nickname} has changed its name to ${newName}`);
    user.nickname = newName;
    this.broadcast(msg, id);
    return;
  }
  public getOnlineUsers(): User[]{
    const online : User[] = [];
    for (const [id, user] of this.users) {
      online.push(user);
    }
    if(online.length === 0){
        console.log("No one is here")
    }
    return online;
  }
  public userQuit(id : string) : void {
    this.leave(id);
  }

}
export { ChatRoom };
