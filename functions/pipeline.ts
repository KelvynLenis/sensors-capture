import { Accelerometer } from "expo-sensors";
import { processSample } from "./processSample";
import { exportToTxt } from "./export";
import { resetState } from "./state";
import { sendWS, startWS, stopWS } from "./wsClient";

let buffer: any[] = [];
let lastExport = Date.now();

export function startPipeline() {
  resetState();
  buffer = [];

  startWS();

  Accelerometer.setUpdateInterval(50);

  const sub = Accelerometer.addListener((acc) => {
    const processedSample = processSample(acc, Date.now());
    if (processedSample) {
      // buffer.push(processedSample);
      const convertedSample = [
        processedSample.ax,
        processedSample.ay,
        processedSample.az,
      ];

      sendWS({
        type: "sample",
        data: convertedSample,
      });
    }

    // console.log("buffer size: ", buffer.length);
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
