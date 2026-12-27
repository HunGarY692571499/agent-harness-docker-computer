use axum::{
    extract::{State, WebSocketUpgrade},
    response::IntoResponse,
    routing::{get, post},
    Json, Router,
};
use bollard::Docker;
use serde::{Deserialize, Serialize};
use std::sync::Arc;
use tokio::sync::broadcast;
use tower_http::cors::CorsLayer;
use tracing::info;

#[derive(Clone)]
struct AppState {
    docker: Docker,
    events: broadcast::Sender<String>,
}

#[derive(Serialize)]
struct VMStatus {
    state: String,
    id: Option<String>,
}

#[derive(Deserialize)]
struct StartReq {
    profile: Option<String>,
}

async fn health() -> &'static str {
    "ok"
}

async fn vm_status(State(_st): State<Arc<AppState>>) -> Json<VMStatus> {
    Json(VMStatus {
        state: "stopped".into(),
        id: None,
    })
}

async fn vm_start(State(st): State<Arc<AppState>>, Json(_req): Json<StartReq>) -> impl IntoResponse {
    let _ = st.events.send(r#"{"type":"vm.starting"}"#.to_string());
    // TODO: bollard create + start with volume
    let _ = st.events.send(r#"{"type":"vm.started","id":"sbx-default"}"#.to_string());
    Json(serde_json::json!({"status":"started"}))
}

async fn ws_events(
    ws: WebSocketUpgrade,
    State(st): State<Arc<AppState>>,
) -> impl IntoResponse {
    let rx = st.events.subscribe();
    ws.on_upgrade(move |socket| handle_socket(socket, rx))
}

async fn handle_socket(mut socket: axum::extract::ws::WebSocket, mut rx: broadcast::Receiver<String>) {
    use axum::extract::ws::Message;
    loop {
        tokio::select! {
            msg = rx.recv() => {
                if let Ok(text) = msg {
                    if socket.send(Message::Text(text)).await.is_err() {
                        break;
                    }
                }
            }
            // incoming from client ignored for now
            _ = socket.recv() => {}
        }
    }
}

#[tokio::main]
async fn main() {
    tracing_subscriber::fmt()
        .with_env_filter("info")
        .init();

    let docker = Docker::connect_with_local_defaults().expect("Docker socket");
    let (tx, _) = broadcast::channel::<String>(256);
    let state = Arc::new(AppState { docker, events: tx });

    let app = Router::new()
        .route("/health", get(health))
        .route("/vm/status", get(vm_status))
        .route("/vm/start", post(vm_start))
        .route("/ws/events", get(ws_events))
        .layer(CorsLayer::permissive())
        .with_state(state);

    let listener = tokio::net::TcpListener::bind("0.0.0.0:7878").await.unwrap();
    info!("Harness Daemon listening on :7878");
    axum::serve(listener, app).await.unwrap();
}
