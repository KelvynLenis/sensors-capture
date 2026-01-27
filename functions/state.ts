// state.ts
export const state = {
  lastTs: 0,

  // gravidade estimada (low-pass)
  gx: 0,
  gy: 0,
  gz: 0,

  // velocidade
  vx: 0,
  vy: 0,
  vz: 0,

  // posição
  px: 0,
  py: 0,
  pz: 0,
};

export function resetState() {
  state.lastTs = 0;

  state.gx = 0;
  state.gy = 0;
  state.gz = 0;

  state.vx = 0;
  state.vy = 0;
  state.vz = 0;

  state.px = 0;
  state.py = 0;
  state.pz = 0;
}
