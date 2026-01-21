import { RawAcc, ProcessedSample } from "../interfaces/types";
import { integrate } from "./state";

const GRAVITY_ALPHA = 0.8;
let gx = 0,
  gy = 0,
  gz = 0;

export function processSample(
  acc: RawAcc,
  timestamp: number
): ProcessedSample | null {
  // filtro de gravidade (high-pass)
  gx = GRAVITY_ALPHA * gx + (1 - GRAVITY_ALPHA) * acc.x;
  gy = GRAVITY_ALPHA * gy + (1 - GRAVITY_ALPHA) * acc.y;
  gz = GRAVITY_ALPHA * gz + (1 - GRAVITY_ALPHA) * acc.z;

  const ax = acc.x - gx;
  const ay = acc.y - gy;
  const az = acc.z - gz;

  // rejeição de silêncio
  const energy = Math.abs(ax) + Math.abs(ay) + Math.abs(az);
  if (energy < 0.02) return null;

  // integração
  const integrated = integrate(ax, ay, az, timestamp);
  if (!integrated) return null;

  return {
    timestamp,
    ax,
    ay,
    az,
    ...integrated,
  };
}
