import { Accelerometer } from "expo-sensors";
import { processSample } from "./processSample";
import { exportToTxt } from "./export";
import { resetState } from "./state";

let buffer: any[] = [];
let lastExport = Date.now();

export function startPipeline() {
  resetState();
  buffer = [];

  Accelerometer.setUpdateInterval(50);

  const sub = Accelerometer.addListener((acc) => {
    const processedSample = processSample(acc, Date.now());
    if (processedSample) {
      buffer.push(processedSample);
    }
  });

  return () => {
    sub.remove();

    if (buffer.length >= 10) {
      exportToTxt(buffer);
    } else {
      console.warn("Buffer insuficiente, não exportado");
    }
  };
}
