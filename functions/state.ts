let lastTimestamp: number | null = null;

let vx = 0,
  vy = 0,
  vz = 0;
let px = 0,
  py = 0,
  pz = 0;

export function resetState() {
  lastTimestamp = null;
  vx = vy = vz = 0;
  px = py = pz = 0;
}

export function integrate(
  ax: number,
  ay: number,
  az: number,
  timestamp: number
) {
  if (lastTimestamp === null) {
    lastTimestamp = timestamp;
    return null;
  }

  const dt = (timestamp - lastTimestamp) / 1000;
  lastTimestamp = timestamp;

  if (dt <= 0 || dt > 0.2) return null;

  vx += ax * dt;
  vy += ay * dt;
  vz += az * dt;

  px += vx * dt;
  py += vy * dt;
  pz += vz * dt;

  return { vx, vy, vz, px, py, pz };
}
