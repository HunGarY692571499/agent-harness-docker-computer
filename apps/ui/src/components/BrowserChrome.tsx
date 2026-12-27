import React from "react";
import { useStore } from "../store";

export default function BrowserChrome() {
  const { tabs, active, setActive, addTab, toggleSidebar, vmState } = useStore();

  return (
    <header className="h-12 bg-zinc-900 border-b border-zinc-800 flex items-center px-2 gap-2 select-none">
      <button onClick={toggleSidebar} className="px-2 py-1 hover:bg-zinc-800 rounded text-xs">☰</button>
      <div className="flex gap-1 flex-1 overflow-x-auto">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActive(t.id)}
            className={`px-3 py-1 text-sm rounded-t ${active === t.id ? "bg-zinc-800" : "hover:bg-zinc-800/50"}`}
          >
            {t.title}
          </button>
        ))}
        <button
          onClick={() => addTab({ id: "term-" + Date.now(), type: "terminal", title: "Terminal" })}
          className="px-2 text-zinc-400 hover:text-white"
        >
          +
        </button>
      </div>
      <div className="text-xs px-2 py-1 rounded bg-zinc-800">
        VM: <span className={vmState === "running" ? "text-green-400" : "text-yellow-400"}>{vmState}</span>
      </div>
    </header>
  );
}
