import { FilteredSample, ProcessedSample, RawSample } from "@/interfaces/types";

const ALPHA = 0.8;

let gx = 0,
  gy = 0,
  gz = 0;

export function highPass(sample: RawSample): FilteredSample {
  gx = ALPHA * gx + (1 - ALPHA) * sample.ax;
  gy = ALPHA * gy + (1 - ALPHA) * sample.ay;
  gz = ALPHA * gz + (1 - ALPHA) * sample.az;

  return {
    ax: sample.ax - gx,
    ay: sample.ay - gy,
    az: sample.az - gz,
    timestamp: sample.timestamp,
  };
}

const G = 9.80665;

export function normalize(sample: ProcessedSample): ProcessedSample {
  return {
    ...sample,
    ax: sample.ax * G,
    ay: sample.ay * G,
    az: sample.az * G,
  };
}
