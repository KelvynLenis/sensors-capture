// windowProcessor.ts
import { sendWS } from "./wsClient";

const WINDOW_SIZE = 256;
const OVERLAP = 128;

let buffer: number[][] = [];

export function pushSample(sample: number[]) {
  buffer.push(sample);

  if (buffer.length < WINDOW_SIZE) return;

  const window = buffer.slice(0, WINDOW_SIZE);
  buffer = buffer.slice(OVERLAP);

  if (!isValidWindow(window)) return;

  const fft = computeFFT(window);

  sendWS({
    type: "fft_window",
    data: fft,
  });
}

function isValidWindow(window: number[][]) {
  let energy = 0;
  for (const row of window) {
    for (const v of row) energy += v * v;
  }
  return energy > 1e-6;
}

// FFT simples (placeholder)
function computeFFT(window: number[][]) {
  // aqui você pode plugar FFT real depois
  return window.flat();
}
