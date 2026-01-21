// types.ts
export type SensorSample = {
  timestamp: number;

  ax: number;
  ay: number;
  az: number;

  gx: number;
  gy: number;
  gz: number;
};

export interface StateSample {
  px: number;
  py: number;
  pz: number;

  vx: number;
  vy: number;
  vz: number;

  ax: number;
  ay: number;
  az: number;

  timestamp: number;
}

export interface RawSample {
  ax: number;
  ay: number;
  az: number;
  timestamp: number;
}

export interface RawAcc {
  x: number;
  y: number;
  z: number;
}

export interface ProcessedSample {
  timestamp: number;

  ax: number;
  ay: number;
  az: number;

  vx: number;
  vy: number;
  vz: number;

  px: number;
  py: number;
  pz: number;
}

export interface FilteredSample {
  ax: number;
  ay: number;
  az: number;
  timestamp: number;
}
