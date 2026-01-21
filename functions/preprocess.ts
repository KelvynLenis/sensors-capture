// preprocess.ts
import { SensorSample } from "../interfaces/types";

const GRAVITY = 9.81;
const ALPHA = 0.8; // filtro passa-baixa

let prev: SensorSample | null = null;

export function preprocess(sample: SensorSample): SensorSample {
  if (!prev) {
    prev = sample;
    return sample;
  }

  const filtered: SensorSample = {
    timestamp: sample.timestamp,

    ax: ALPHA * prev.ax + ((1 - ALPHA) * sample.ax) / GRAVITY,
    ay: ALPHA * prev.ay + ((1 - ALPHA) * sample.ay) / GRAVITY,
    az: ALPHA * prev.az + ((1 - ALPHA) * sample.az) / GRAVITY,

    gx: ALPHA * prev.gx + (1 - ALPHA) * sample.gx,
    gy: ALPHA * prev.gy + (1 - ALPHA) * sample.gy,
    gz: ALPHA * prev.gz + (1 - ALPHA) * sample.gz,
  };

  prev = filtered;
  return filtered;
}
