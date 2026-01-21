// window.ts
import { StateSample } from "../interfaces/types";

const WINDOW_SIZE = 50; // ~2.5s se 20Hz
let window: StateSample[] = [];

export function pushWindow(sample: StateSample): StateSample[] | null {
  window.push(sample);

  if (window.length >= WINDOW_SIZE) {
    const ready = [...window];
    window = [];
    return ready;
  }

  return null;
}
