// integrate.ts
import { SensorSample, StateSample } from "../interfaces/types";

let lastTime: number | null = null;

// velocidade
let vx = 0;
let vy = 0;
let vz = 0;

// posição
let px = 0;
let py = 0;
let pz = 0;

export function integrate(sample: SensorSample): StateSample {
  if (lastTime === null) {
    lastTime = sample.timestamp;

    // primeiro sample → sem integração
    return {
      timestamp: sample.timestamp,
      ax: sample.ax,
      ay: sample.ay,
      az: sample.az,
      vx,
      vy,
      vz,
      px,
      py,
      pz,
    };
  }

  const dt = (sample.timestamp - lastTime) / 1000; // ms → segundos
  lastTime = sample.timestamp;

  // integrar velocidade
  vx += sample.ax * dt;
  vy += sample.ay * dt;
  vz += sample.az * dt;

  // integrar posição
  px += vx * dt;
  py += vy * dt;
  pz += vz * dt;

  return {
    timestamp: sample.timestamp,

    // aceleração original (já normalizada/filtrada antes)
    ax: sample.ax,
    ay: sample.ay,
    az: sample.az,

    // estado integrado
    vx,
    vy,
    vz,
    px,
    py,
    pz,
  };
}
