// wsClient.ts
let ws: WebSocket | null = null;

const WS_URL = "ws://192.168.0.2:8000/ws"; // ajuste aqui

export function startWS() {
  if (ws && ws.readyState === WebSocket.OPEN) return;

  ws = new WebSocket(WS_URL);

  ws.onopen = () => {
    console.log("[WS] Conectado");
  };

  ws.onmessage = (event) => {
    try {
      const msg = JSON.parse(event.data);
      console.log("[WS] Resposta:", msg);
    } catch {
      console.log("[WS] Msg:", event.data);
    }
  };

  ws.onerror = (err) => {
    console.error("[WS] Erro:", err);
  };

  ws.onclose = () => {
    console.log("[WS] Fechado");
    ws = null;
  };
}

export function sendWS(data: any) {
  if (!ws || ws.readyState !== WebSocket.OPEN) return;
  ws.send(JSON.stringify(data));
}

export function stopWS() {
  if (ws) {
    ws.close();
    ws = null;
  }
}
