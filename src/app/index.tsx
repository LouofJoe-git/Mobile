import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { supabase } from "../lib/supabase";

export default function Login() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleAuth = async () => {
    // 1. Bersihkan spasi tak terlihat dengan .trim() (Aturan Emas Modul 4 Hal. 15)
    const cleanEmail = email.trim();
    const cleanName = name.trim();

    if (!cleanEmail || !password) {
      Alert.alert("Peringatan", "Email dan Password wajib diisi!");
      return;
    }

    if (isRegistering && !cleanName) {
      Alert.alert("Peringatan", "Nama / Callsign wajib diisi saat mendaftar!");
      return;
    }

    // 2. Aktifkan loading state untuk mencegah klik ganda (Multiple Submission)
    setLoading(true);

    try {
      if (isRegistering) {
        // MODE DAFTAR (SIGN UP) + Metadata nama pengguna
        const { error } = await supabase.auth.signUp({
          email: cleanEmail,
          password: password,
          options: {
            data: {
              full_name: cleanName,
            },
          },
        });

        if (error) {
          Alert.alert("Gagal Mendaftar", error.message);
        } else {
          Alert.alert("Berhasil!", "Akun berhasil dibuat!");
        }
      } else {
        // MODE MASUK (SIGN IN)
        const { error } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password: password,
        });

        if (error) {
          Alert.alert("Gagal Masuk", error.message);
        }
        // Catatan: Jika berhasil login, AuthContext & Route Guard di _layout.tsx
        // akan otomatis mengarahkan user ke halaman /dashboard!
      }
    } catch (err: any) {
      Alert.alert("Error", err.message || "Terjadi kesalahan jaringan.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Text style={styles.logo}>MyDeadline</Text>
        <Text style={styles.subtitle}>Kelola tugas dan deadline bersama</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>
          {isRegistering ? "Daftar Akun Baru 🚀" : "Selamat Datang 👋"}
        </Text>
        <Text style={styles.description}>
          {isRegistering
            ? "Lengkapi data untuk membuat akun MyDeadline"
            : "Masuk dengan akun email kamu untuk melanjutkan"}
        </Text>

        {isRegistering && (
          <>
            <Text style={styles.label}>Nama Panggilan (Callsign)</Text>
            <TextInput
              style={styles.input}
              placeholder="Masukkan nama kamu"
              placeholderTextColor="#94A3B8"
              value={name}
              onChangeText={setName}
            />
          </>
        )}

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="contoh@email.com"
          placeholderTextColor="#94A3B8"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Minimal 6 karakter"
          placeholderTextColor="#94A3B8"
          secureTextEntry
          autoCapitalize="none"
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          style={[styles.button, loading && { opacity: 0.7 }]}
          onPress={handleAuth}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.buttonText}>
              {isRegistering ? "Daftar Sekarang" : "Masuk"}
            </Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.switchButton}
          onPress={() => setIsRegistering(!isRegistering)}
          disabled={loading}
        >
          <Text style={styles.switchText}>
            {isRegistering
              ? "Sudah punya akun? Masuk di sini"
              : "Belum punya akun? Daftar di sini"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EFF6FF",
    justifyContent: "center",
    padding: 24,
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 32,
  },
  logo: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#2563EB",
  },
  subtitle: {
    fontSize: 15,
    color: "#64748B",
    marginTop: 8,
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 24,
    borderRadius: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1E293B",
  },
  description: {
    color: "#64748B",
    marginTop: 8,
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#334155",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#F1F5F9",
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    marginBottom: 16,
  },
  button: {
    backgroundColor: "#3B82F6",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 4,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  switchButton: {
    marginTop: 18,
    alignItems: "center",
  },
  switchText: {
    color: "#2563EB",
    fontSize: 14,
    fontWeight: "600",
  },
});