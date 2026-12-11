import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import * as DocumentPicker from "expo-document-picker";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useTasks } from "../context/TaskContext";

export default function AddTask() {
  const { user } = useAuth();
  const [subject, setSubject] = useState("");
  const [title, setTitle] = useState("");
  const [deadline, setDeadline] = useState("");
  const [saving, setSaving] = useState(false);
  const [document, setDocument] =
    useState<DocumentPicker.DocumentPickerAsset | null>(null);
  const [image, setImage] = useState<string | null>(null);
  const { addTask } = useTasks();

  const handleSave = async () => {
    if (!subject.trim() || !title.trim() || !deadline.trim()) {
      alert("Mohon lengkapi semua kolom tugas!");
      return;
    }

    addTask({
      id: Date.now(),
      subject: subject.trim(),
      title: title.trim(),
      deadline: deadline.trim(),
      fileName: document?.name,
      fileSize: document?.size,
      fileType: document?.mimeType,
      imageUri: image ?? undefined,
    });

    router.back();
  };

  const pickDocument = async () => {
    const result = await DocumentPicker.getDocumentAsync({});

    if (!result.canceled) {
      setDocument(result.assets[0]);
    }
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      alert("Izin akses galeri ditolak!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Tambah Tugas</Text>

      <Text style={styles.label}>Mata Kuliah</Text>

      <TextInput
        style={styles.input}
        placeholder="Contoh: Pemrograman Mobile"
        value={subject}
        onChangeText={setSubject}
      />

      <Text style={styles.label}>Nama Tugas</Text>

      <TextInput
        style={styles.input}
        placeholder="Contoh: Membuat UI"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Deadline</Text>

      <TextInput
        style={styles.input}
        placeholder="Contoh: 20 Oktober 2026"
        value={deadline}
        onChangeText={setDeadline}
      />

      <Text style={styles.label}>Lampiran File (Opsional)</Text>

      <TouchableOpacity style={styles.pickButton} onPress={pickDocument}>
        <Text style={styles.pickButtonText}>
          📎 {document ? "Ganti File Lampiran" : "Pilih File Tugas"}
        </Text>
      </TouchableOpacity>

      {document && (
        <View style={styles.fileCard}>
          <Text style={styles.fileLabel}>Nama File:</Text>
          <Text style={styles.fileValue}>{document.name}</Text>

          <Text style={styles.fileLabel}>Ukuran:</Text>
          <Text style={styles.fileValue}>
            {document.size ? `${document.size} bytes` : "Tidak diketahui"}
          </Text>

          <Text style={styles.fileLabel}>Tipe File (MIME):</Text>
          <Text style={styles.fileValue}>
            {document.mimeType ?? "Tidak diketahui"}
          </Text>
        </View>
      )}

      <Text style={styles.label}>Foto Catatan / Papan Tulis (Opsional)</Text>

      <TouchableOpacity style={styles.pickButton} onPress={pickImage}>
        <Text style={styles.pickButtonText}>
          🖼️ {image ? "Ganti Foto Galeri" : "Pilih Foto dari Galeri"}
        </Text>
      </TouchableOpacity>

      {image && (
        <View style={styles.imageCard}>
          <Image source={{ uri: image }} style={styles.previewImage} />
          <TouchableOpacity
            onPress={() => setImage(null)}
            style={{ marginTop: 8 }}
          >
            <Text
              style={{
                color: "#EF4444",
                fontWeight: "600",
                textAlign: "center",
              }}
            >
              Hapus Foto
            </Text>
          </TouchableOpacity>
        </View>
      )}

      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Simpan Tugas</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.cancelButton}
        onPress={() => router.back()}
      >
        <Text style={styles.cancelText}>Batal</Text>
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

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#1E293B",
    marginBottom: 30,
  },

  label: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#334155",
    marginBottom: 8,
    marginTop: 12,
  },

  input: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 12,
    fontSize: 15,
  },

  button: {
    backgroundColor: "#3B82F6",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 30,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  cancelButton: {
    padding: 16,
    alignItems: "center",
    marginTop: 10,
  },

  cancelText: {
    color: "#64748B",
    fontWeight: "600",
  },

  pickButton: {
    backgroundColor: "#DBEAFE",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#93C5FD",
  },
  pickButtonText: {
    color: "#1D4ED8",
    fontWeight: "bold",
    fontSize: 14,
  },
  fileCard: {
    backgroundColor: "#FFFFFF",
    padding: 14,
    borderRadius: 12,
    marginTop: 12,
  },
  fileLabel: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 4,
  },
  fileValue: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1E293B",
  },
  imageCard: {
    backgroundColor: "#FFFFFF",
    padding: 12,
    borderRadius: 12,
    marginTop: 12,
  },
  previewImage: {
    width: "100%",
    height: 200,
    borderRadius: 10,
  },
});
