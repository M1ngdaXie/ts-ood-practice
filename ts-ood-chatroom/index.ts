import net from "net";
import { ChatRoom } from "./room";

const room = new ChatRoom();
let userCount = 0;

const server = net.createServer((socket) => {
  const id = `user_${++userCount}`;
  const nickname = `匿名${userCount}`;

  const user = { id, nickname, socket };
  room.join(user);

  socket.write(`欢迎！你的昵称是 ${nickname}\n`);

  // 收到消息时
  socket.on("data", (data:any) => {
    const msg = data.toString().trim();
    if (msg) room.handleMessage(id, msg);
  });

  // 断开连接时
  socket.on("end", () => {
    room.leave(id);
  });
});

server.listen(3000, () => {
  console.log("聊天室启动，端口 3000");
});
