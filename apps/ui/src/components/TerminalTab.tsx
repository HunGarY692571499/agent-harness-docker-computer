import React, { useEffect, useRef } from "react";
import { Terminal } from "xterm";
import { FitAddon } from "xterm-addon-fit";
import "xterm/css/xterm.css";

export default function TerminalTab() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const term = new Terminal({ theme: { background: "#09090b" }, fontSize: 13 });
    const fit = new FitAddon();
    term.loadAddon(fit);
    term.open(ref.current);
    fit.fit();
    term.writeln("Agent Harness Terminal (PTY-Bridge Phase 1 stub)");
    term.writeln("Connecting to VM shell…");
    // TODO: WS /ws/pty
    return () => term.dispose();
  }, []);

  return <div ref={ref} className="w-full h-full" />;
}
