// imuStreamer.ts
const WS_URL = "ws://SEU_IP:8765";

let ws: WebSocket | null = null;

export function startWS() {
  ws = new WebSocket(WS_URL);

  ws.onopen = () => {
    console.log("WS conectado");
  };

  ws.onerror = (e) => {
    console.error("WS erro", e);
  };

  ws.onmessage = (e) => {
    try {
      const msg = JSON.parse(e.data);
      console.log("Resposta backend:", msg);
    } catch {}
  };
}

export function stopWS() {
  ws?.close();
  ws = null;
}
