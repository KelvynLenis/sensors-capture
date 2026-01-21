import { useRef } from "react";
import { Button, View } from "react-native";
import { startPipeline } from "@/functions/pipeline";
import { exportToTxt } from "@/functions/export";

export default function HomeScreen() {
  const stopRef = useRef<null | (() => void)>(null);

  const start = () => {
    if (!stopRef.current) {
      stopRef.current = startPipeline();
      console.log("Pipeline iniciado");
    }
  };

  const stop = async () => {
    if (stopRef.current) {
      const samples = stopRef.current();
      stopRef.current = null;

      console.log("Pipeline parado");

      if (samples.length > 0) {
        await exportToTxt(samples);
      }
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", gap: 20 }}>
      <Button title="Iniciar captura" onPress={start} />
      <Button title="Parar captura" onPress={stop} />
    </View>
  );
}
