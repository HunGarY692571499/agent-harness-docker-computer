import React from "react";
import { useStore } from "./store";
import BrowserChrome from "./components/BrowserChrome";
import DesktopHome from "./components/DesktopHome";
import Sidebar from "./components/Sidebar";
import TerminalTab from "./components/TerminalTab";

export default function App() {
  const { tabs, active, sidebarOpen } = useStore();
  const tab = tabs.find((t) => t.id === active) ?? tabs[0];

  return (
    <div className="h-screen flex flex-col bg-zinc-950 text-zinc-100 font-sans">
      <BrowserChrome />
      <div className="flex flex-1 overflow-hidden">
        <main className="flex-1 overflow-auto relative">
          {tab.type === "home" && <DesktopHome />}
          {tab.type === "terminal" && <TerminalTab />}
          {tab.type === "web" && (
            <iframe src={tab.target} className="w-full h-full border-0 bg-white" title={tab.title} />
          )}
          {tab.type === "file" && (
            <div className="p-4 text-zinc-400">File editor (Monaco) for {tab.target} — Phase 1 stub</div>
          )}
        </main>
        {sidebarOpen && <Sidebar />}
      </div>
    </div>
  );
}
