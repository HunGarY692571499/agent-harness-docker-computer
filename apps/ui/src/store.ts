import { create } from "zustand";

export type TabType = "home" | "web" | "file" | "terminal";

export interface Tab {
  id: string;
  type: TabType;
  title: string;
  target?: string;
}

interface Store {
  tabs: Tab[];
  active: string;
  sidebarOpen: boolean;
  vmState: "stopped" | "starting" | "running" | "error";
  events: string[];
  addTab: (t: Tab) => void;
  setActive: (id: string) => void;
  toggleSidebar: () => void;
  setVmState: (s: Store["vmState"]) => void;
  pushEvent: (e: string) => void;
}

export const useStore = create<Store>((set) => ({
  tabs: [{ id: "home", type: "home", title: "Desktop" }],
  active: "home",
  sidebarOpen: true,
  vmState: "stopped",
  events: [],
  addTab: (t) => set((s) => ({ tabs: [...s.tabs.filter(x => x.id !== t.id), t], active: t.id })),
  setActive: (id) => set({ active: id }),
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  setVmState: (vmState) => set({ vmState }),
  pushEvent: (e) => set((s) => ({ events: [...s.events.slice(-100), e] })),
}));
