import { ProcessedSample } from "@/interfaces/types";
import * as FileSystem from "expo-file-system";
import * as Sharing from "expo-sharing";

export async function exportToTxt(
  samples: ProcessedSample[],
  filename = "imu_data.txt",
  share = true
) {
  // Formato aceito pelo load_raw_file:
  // ax ay az
  // ax ay az
  const content = samples.map((s) => `${s.ax} ${s.ay} ${s.az}`).join("\n");

  const path = FileSystem.documentDirectory + filename;

  await FileSystem.writeAsStringAsync(path, content, {
    encoding: FileSystem.EncodingType.UTF8,
  });

  console.log("Arquivo salvo em:", path);

  if (share && (await Sharing.isAvailableAsync())) {
    await Sharing.shareAsync(path, {
      mimeType: "text/plain",
      dialogTitle: "Exportar dados IMU",
    });
  }

  return path;
}
