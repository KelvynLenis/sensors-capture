// pipeline.ts
import { Accelerometer } from "expo-sensors";
import { processSample } from "./processSample";
import { resetState } from "./state";
import { exportToTxt } from "./export";

import { startWS, stopWS } from "./wsClient";
import { pushSample } from "./windowProcessor";

let buffer: any[] = [];

export function startPipeline() {
  console.log("Pipeline iniciado");

  resetState();
  buffer = [];

  // 1️⃣ conecta WS antes de tudo
  startWS();

  Accelerometer.setUpdateInterval(50); // 20Hz

  const sub = Accelerometer.addListener((acc) => {
    const processedSample = processSample(acc, Date.now());

    if (!processedSample) return;

    buffer.push(processedSample);

    // vetor numérico enviado ao pipeline
    const stateVec = [
      processedSample.px,
      processedSample.py,
      processedSample.pz,
      processedSample.vx,
      processedSample.vy,
      processedSample.vz,
      processedSample.ax,
      processedSample.ay,
      processedSample.az,
    ];

    pushSample(stateVec);
  });

  // 2️⃣ função de parada
  return () => {
    console.log("Pipeline finalizado");

    sub.remove();
    stopWS();

    // export opcional (debug local)
    if (buffer.length >= 50) {
      exportToTxt(buffer);
    } else {
      console.warn("Buffer insuficiente, não exportado");
    }
  };
}
