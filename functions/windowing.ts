import { ProcessedSample } from "@/interfaces/types";

const WINDOW_SIZE = 50;
const MIN_STD = 0.05;

export function isValidWindow(window: ProcessedSample[]): boolean {
  if (window.length < WINDOW_SIZE) return false;

  const mags = window.map((s) =>
    Math.sqrt(s.ax * s.ax + s.ay * s.ay + s.az * s.az)
  );

  const mean = mags.reduce((a, b) => a + b, 0) / mags.length;
  const variance = mags.reduce((a, b) => a + (b - mean) ** 2, 0) / mags.length;
  const std = Math.sqrt(variance);

  return std > MIN_STD;
}
