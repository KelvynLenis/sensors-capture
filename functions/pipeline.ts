// pipeline.ts
import { Accelerometer } from "expo-sensors";
import { processSample } from "./processSample";
import { resetState } from "./state";
import { startWS, stopWS, sendFrame } from "./wsClient";

export function startPipeline() {
  console.log("[RN] Pipeline iniciado");

  resetState();
  startWS();

  Accelerometer.setUpdateInterval(50); // 20 Hz

  const sub = Accelerometer.addListener((acc) => {
    const processed = processSample(acc, Date.now());
    if (!processed) return;

    const frame = [
      processed.px,
      processed.py,
      processed.pz,
      processed.vx,
      processed.vy,
      processed.vz,
      processed.ax,
      processed.ay,
      processed.az,
    ];

    // defesa final
    if (frame.some((v) => !isFinite(v))) return;

    sendFrame(frame);
  });

  return () => {
    console.log("[RN] Pipeline finalizado");
    sub.remove();
    stopWS();
  };
}
