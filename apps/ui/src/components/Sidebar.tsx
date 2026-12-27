import React, { useState } from "react";
import { useStore } from "../store";

export default function Sidebar() {
  const { events, toggleSidebar } = useStore();
  const [input, setInput] = useState("");

  return (
    <aside className="w-80 bg-zinc-900 border-l border-zinc-800 flex flex-col">
      <div className="h-10 flex items-center justify-between px-3 border-b border-zinc-800 text-sm">
        <span>Agent</span>
        <button onClick={toggleSidebar} className="text-zinc-400 hover:text-white">✕</button>
      </div>
      <div className="flex-1 overflow-y-auto p-3 text-xs font-mono space-y-1">
        {events.length === 0 && <div className="text-zinc-500">Warte auf Events…</div>}
        {events.map((e, i) => (
          <div key={i} className="text-zinc-300 break-all">{e}</div>
        ))}
      </div>
      <div className="p-3 border-t border-zinc-800">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Agent-Befehl oder Prompt…"
          className="w-full bg-zinc-800 border border-zinc-700 rounded px-2 py-1 text-sm outline-none focus:border-blue-500"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              // TODO: POST /agent/run
              setInput("");
            }
          }}
        />
      </div>
    </aside>
  );
}
