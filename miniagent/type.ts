export type Message = {
  user: string;
  content: string;
  toolName: string;
  permissionLevel: number;
};

export type Result = {
  success: boolean;
  output: string;
};
export type AgentEventMap = {
  "tool:done": { output: string; success: boolean };
  "tool:call": { toolName: string; level: number };
  "auth:denied": { user: string; reason: string };
};