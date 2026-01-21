import { ProcessedSample } from "@/interfaces/types";

const TARGET_DT = 20; // ms → 50Hz

let lastSample: ProcessedSample | null = null;

export function resample(sample: ProcessedSample): ProcessedSample | null {
  if (!lastSample) {
    lastSample = sample;
    return sample;
  }

  const dt = sample.timestamp - lastSample.timestamp;

  if (dt < TARGET_DT * 0.8) return null;
  if (dt > TARGET_DT * 1.2) {
    lastSample = sample;
    return null;
  }

  lastSample = sample;
  return sample;
}
