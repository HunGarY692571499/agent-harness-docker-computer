import React, { useEffect } from "react";
import { useStore } from "../store";

export default function DesktopHome() {
  const { setVmState, pushEvent, addTab } = useStore();

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:7878/ws/events");
    ws.onmessage = (ev) => {
      pushEvent(ev.data);
      try {
        const e = JSON.parse(ev.data);
        if (e.type === "vm.started") setVmState("running");
        if (e.type === "vm.starting") setVmState("starting");
      } catch {}
    };
    return () => ws.close();
  }, []);

  const startVM = async () => {
    setVmState("starting");
    await fetch("http://localhost:7878/vm/start", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ profile: "default" }),
    });
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Agent Desktop</h1>
      <div className="flex gap-4 mb-6">
        <button onClick={startVM} className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded text-sm">
          VM Start
        </button>
        <button
          onClick={() => addTab({ id: "term-main", type: "terminal", title: "Terminal" })}
          className="px-4 py-2 bg-zinc-700 hover:bg-zinc-600 rounded text-sm"
        >
          Terminal öffnen
        </button>
      </div>
      <div className="grid grid-cols-4 gap-4">
        {["src", "docs", "data", "snapshots"].map((name) => (
          <div key={name} className="aspect-square bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-center text-sm">
            📁 {name}
          </div>
        ))}
      </div>
      <p className="mt-6 text-zinc-500 text-sm">/workspace — Phase 1 FS-Proxy folgt</p>
    </div>
  );
}
