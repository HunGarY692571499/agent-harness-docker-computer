CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY,
  name TEXT,
  model TEXT,
  created_at INTEGER
);

CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  session_id TEXT,
  role TEXT,
  content TEXT,
  tool_calls TEXT,
  created_at INTEGER
);

CREATE TABLE IF NOT EXISTS tool_traces (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  run_id TEXT,
  tool_name TEXT,
  args TEXT,
  result TEXT,
  exit_code INTEGER,
  ts INTEGER
);
