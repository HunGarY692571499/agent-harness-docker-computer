# Agent Harness — Docker-Computer Desktop

Agent-Harness mit isolierter Docker Micro-VM (`sbx`) und Linux-PC-artiger Desktop-Oberfläche im Browser-Paradigma.

## Stack
- **Daemon:** Rust + Axum + Tokio + Bollard (Docker API) + SQLite
- **UI:** Vite + React 18 + TypeScript + Zustand + xterm.js + Tailwind
- **VM:** Docker container (`sbx-base` Ubuntu 24.04) mit persistentem `/workspace` Volume
- **Events:** WebSocket `/ws/events`

## Quick Start

```bash
# 1. Docker base image
docker build -t sbx-base docker/sbx-base

# 2. Daemon
cd apps/daemon
cargo run                 # listens on :7878

# 3. UI (in another terminal)
cd apps/ui
npm install
npm run dev               # http://localhost:5173
```

## Phase 1 Status
- [x] Daemon skeleton with VM start/status + WS events
- [x] Browser chrome, Desktop home, Sidebar, Terminal tab
- [x] Live event stream from daemon
- [ ] Full Bollard VM lifecycle (create + volume + limits)
- [ ] PTY bridge
- [ ] Agent tool executor + approval gates
- [ ] FS proxy for desktop grid

See the original blueprint for full contracts and Phase 2/3 roadmap.

## Structure
```
apps/daemon/     Rust harness daemon
apps/ui/         React browser UI
crates/shared/   Shared types
docker/sbx-base/ Base image
migrations/      SQLite schema
```
