import { Result } from "./type";

interface Command {
  execute(): Result;
  undo(): void;
}
class ShellCommand implements Command{
  execute(): Result {
    console.log("Executing shell command")
    return {success : true, output : "click to see the result"}
  }
  undo(): void {
    console.log("undo the shell command")
  }
}
class SearchCommand implements Command{
  execute(): Result {
    console.log("Executing Search command");
    return {success : true, output : "click to see the result"}
  }
  undo(): void {
    console.log("undo the search command")
  }
}
class FileCommand implements Command {
  execute(): Result {
    console.log("Executing File command");
    return { success: true, output: "click to see the result" };
  }
  undo(): void {
    console.log("undo the File command");
  }
}
export { Command, FileCommand, SearchCommand, ShellCommand };

