import { ChatCommand, List, Nick, Quit } from "./chatCommand";
import { ChatRoom } from "./room";

export class CommandFactory {
  constructor(private room : ChatRoom) {

  }
  create(commandName: string): ChatCommand {
    switch (commandName) {
      case "nick":
        return new Nick(this.room);
      case "quit":
        return new Quit(this.room);
      case "list":
        return new List(this.room);
      default:
        throw new Error(`Unknown tool: ${commandName}`);
    }
  }
}

