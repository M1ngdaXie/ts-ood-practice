import { net } from 'net';


export type User = {
  id: string;
  nickname: string;
  socket: net.Socket;
};
