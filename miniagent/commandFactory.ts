import { Command, FileCommand, SearchCommand, ShellCommand } from "./commmand";


class CommandFactory {
  create(toolName: string): Command {
    switch (toolName) {
      case "shell":
        return new ShellCommand();
      case "search":
        return new SearchCommand();
      case "file":
        return new FileCommand();
      default:
        throw new Error(`Unknown tool: ${toolName}`);
    }
  }
}
export { CommandFactory };

