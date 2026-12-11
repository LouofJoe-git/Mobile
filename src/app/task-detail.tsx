import { useTasks } from "@/context/TaskContext";
import { router, useLocalSearchParams } from "expo-router";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function TaskDetail() {
  const { id } = useLocalSearchParams();
  const { tasks } = useTasks();

  // Ambil data tugas asli dari TaskContext berdasarkan id (URI foto tetap 100% utuh)
  const task = tasks.find((item) => String(item.id) === String(id));

  if (!task) {
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.emptyText}>Tugas tidak ditemukan.</Text>
        <TouchableOpacity
          style={[styles.backButton, { marginTop: 20, width: "100%" }]}
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>← Kembali ke Dashboard</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>Detail Tugas</Text>

      {/* Informasi Utama Tugas */}
      <View style={styles.card}>
        <Text style={styles.subject}>{task.subject}</Text>
        <Text style={styles.title}>{task.title}</Text>
        <Text style={styles.deadline}>📅 Deadline: {task.deadline}</Text>
      </View>

      {/* Lampiran Dokumen (hasil expo-document-picker) */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>📎 Lampiran Dokumen</Text>
        {task.fileName ? (
          <>
            <Text style={styles.label}>Nama File</Text>
            <Text style={styles.value}>{task.fileName}</Text>

            <Text style={styles.label}>Ukuran</Text>
            <Text style={styles.value}>
              {task.fileSize ? `${task.fileSize} bytes` : "Tidak diketahui"}
            </Text>

            <Text style={styles.label}>Tipe File (MIME)</Text>
            <Text style={styles.value}>
              {task.fileType || "Tidak diketahui"}
            </Text>
          </>
        ) : (
          <Text style={styles.emptyText}>
            Tidak ada dokumen yang dilampirkan.
          </Text>
        )}
      </View>

      {/* Lampiran Foto Galeri (hasil expo-image-picker) */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>🖼️ Foto Catatan</Text>
        {task.imageUri ? (
          <Image
            source={{ uri: task.imageUri }}
            style={styles.previewImage}
            resizeMode="cover"
          />
        ) : (
          <Text style={styles.emptyText}>Tidak ada foto yang dilampirkan.</Text>
        )}
      </View>

      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backButtonText}>← Kembali ke Dashboard</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EFF6FF",
  },
  content: {
    padding: 24,
    paddingTop: 70,
    paddingBottom: 120,
  },
  center: {
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1E293B",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
  },
  subject: {
    color: "#3B82F6",
    fontSize: 14,
    fontWeight: "bold",
  },
  title: {
    color: "#1E293B",
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 6,
  },
  deadline: {
    color: "#64748B",
    fontSize: 14,
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1E293B",
    marginBottom: 10,
  },
  label: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 6,
  },
  value: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1E293B",
  },
  emptyText: {
    color: "#94A3B8",
    fontStyle: "italic",
  },
  previewImage: {
    width: "100%",
    height: 240,
    borderRadius: 12,
    marginTop: 6,
  },
  backButton: {
    backgroundColor: "#3B82F6",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 8,
  },
  backButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
