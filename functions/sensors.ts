// sensors.ts
import { Accelerometer, Gyroscope } from "expo-sensors";
import { SensorSample } from "../interfaces/types";

const SENSOR_INTERVAL = 50; // ms → ~20Hz

Accelerometer.setUpdateInterval(SENSOR_INTERVAL);
Gyroscope.setUpdateInterval(SENSOR_INTERVAL);

let lastAcc = { x: 0, y: 0, z: 0 };
let lastGyro = { x: 0, y: 0, z: 0 };

export function startSensors(onSample: (s: SensorSample) => void) {
  const accSub = Accelerometer.addListener((acc) => {
    lastAcc = acc;
  });

  const gyroSub = Gyroscope.addListener((gyro) => {
    lastGyro = gyro;

    const sample: SensorSample = {
      timestamp: Date.now(),

      ax: lastAcc.x,
      ay: lastAcc.y,
      az: lastAcc.z,

      gx: lastGyro.x,
      gy: lastGyro.y,
      gz: lastGyro.z,
    };

    onSample(sample);
  });

  return () => {
    accSub.remove();
    gyroSub.remove();
  };
}
