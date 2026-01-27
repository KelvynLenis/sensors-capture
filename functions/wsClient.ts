// wsClient.ts
let ws: WebSocket | null = null;

const WS_URL = "ws://192.168.0.2:8000/ws"; // ajuste para seu IP local

export function startWS() {
  if (ws) return;

  ws = new WebSocket(WS_URL);

  ws.onopen = () => console.log("[WS] conectado");
  ws.onclose = () => console.log("[WS] desconectado");
  ws.onerror = (e) => console.error("[WS] erro", e);

  ws.onmessage = (msg) => {
    console.log("[WS] resposta:", msg.data);
  };
}

export function sendFrame(frame: number[]) {
  if (!ws || ws.readyState !== WebSocket.OPEN) return;

  ws.send(
    JSON.stringify({
      type: "imu_frame",
      data: frame,
    }),
  );
}

export function stopWS() {
  if (ws) {
    ws.close();
    ws = null;
  }
}
