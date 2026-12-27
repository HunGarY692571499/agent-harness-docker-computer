export type EventType =
  | "agent.thinking"
  | "tool.call"
  | "tool.stdout"
  | "tool.stderr"
  | "tool.done"
  | "approval.required"
  | "vm.port_opened"
  | "vm.started"
  | "fs.changed"
  | "agent.stopped";

export interface HarnessEvent {
  type: EventType;
  run_id?: string;
  [key: string]: unknown;
}
