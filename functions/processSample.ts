// processSample.ts
import { state } from "./state";

const ALPHA = 0.9; // low-pass (gravidade)
const ENERGY_MIN = 1e-4; // rejeição de silêncio

export function processSample(
  acc: { x: number; y: number; z: number },
  ts: number,
) {
  if (state.lastTs === 0) {
    state.lastTs = ts;
    return null;
  }

  const dt = (ts - state.lastTs) / 1000;
  state.lastTs = ts;

  if (dt <= 0 || dt > 0.2) return null;

  // =========================
  // 1️⃣ Low-pass → gravidade
  // =========================
  state.gx = ALPHA * state.gx + (1 - ALPHA) * acc.x;
  state.gy = ALPHA * state.gy + (1 - ALPHA) * acc.y;
  state.gz = ALPHA * state.gz + (1 - ALPHA) * acc.z;

  // =========================
  // 2️⃣ High-pass → aceleração linear
  // =========================
  const ax = acc.x - state.gx;
  const ay = acc.y - state.gy;
  const az = acc.z - state.gz;

  // =========================
  // 3️⃣ Rejeição de silêncio
  // =========================
  const energy = ax * ax + ay * ay + az * az;
  if (energy < ENERGY_MIN) return null;

  // =========================
  // 4️⃣ Integração → velocidade
  // =========================
  state.vx += ax * dt;
  state.vy += ay * dt;
  state.vz += az * dt;

  // =========================
  // 5️⃣ Integração → posição
  // =========================
  state.px += state.vx * dt;
  state.py += state.vy * dt;
  state.pz += state.vz * dt;

  // =========================
  // 6️⃣ Normalização leve
  // =========================
  const norm = Math.sqrt(energy);
  const axn = ax / norm;
  const ayn = ay / norm;
  const azn = az / norm;

  return {
    px: state.px,
    py: state.py,
    pz: state.pz,

    vx: state.vx,
    vy: state.vy,
    vz: state.vz,

    ax: axn,
    ay: ayn,
    az: azn,
  };
}
