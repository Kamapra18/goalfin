import { Fonts } from "@/theme/theme";
import { useAppTheme } from "@/theme/themeContext";
import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface ModalFormGoalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (data: { title: string; target_amount: number }) => Promise<void>;
}

export function ModalFormGoal({
  visible,
  onClose,
  onSubmit,
}: ModalFormGoalProps) {
  const { colors, theme } = useAppTheme();
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [displayAmount, setDisplayAmount] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (visible) {
      setTitle("");
      setAmount("");
      setDisplayAmount("");
    }
  }, [visible]);

  const handleAmountChange = (text: string) => {
    const cleanNumber = text.replace(/[^0-9]/g, "");
    if (cleanNumber === "") {
      setAmount("");
      setDisplayAmount("");
      return;
    }
    setAmount(cleanNumber);
    setDisplayAmount(
      new Intl.NumberFormat("id-ID").format(parseInt(cleanNumber))
    );
  };

  const handleSubmit = async () => {
    if (!title.trim()) return Alert.alert("Error", "Masukkan judul goal");
    if (!amount || parseFloat(amount) <= 0)
      return Alert.alert("Error", "Masukkan target nominal");

    try {
      setSubmitting(true);
      await onSubmit({
        title: title.trim(),
        target_amount: parseFloat(amount),
      });
      Alert.alert("Berhasil", "Goal baru telah ditambahkan!");
      onClose();
    } catch (error: any) {
      Alert.alert("Error", error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.overlay}>
        <View
          style={[
            styles.content,
            {
              backgroundColor: theme === "dark" ? "#1A1A1A" : colors.secondary,
            },
          ]}>
          <View style={styles.header}>
            <Text style={[styles.headerTitle, { color: colors.text }]}>
              Buat Goal Baru
            </Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={28} color={colors.text} />
            </TouchableOpacity>
          </View>

          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: colors.text }]}>
              Nama Target
            </Text>
            <TextInput
              style={[
                styles.input,
                { backgroundColor: colors.background, color: colors.text },
              ]}
              placeholder="Contoh: Beli Laptop"
              placeholderTextColor="#888"
              value={title}
              onChangeText={setTitle}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: colors.text }]}>
              Target Nominal
            </Text>
            <View
              style={[
                styles.amountContainer,
                { backgroundColor: colors.background },
              ]}>
              <Text style={[styles.currency, { color: colors.primary }]}>
                Rp
              </Text>
              <TextInput
                style={[styles.amountInput, { color: colors.text }]}
                placeholder="0"
                placeholderTextColor="#888"
                keyboardType="numeric"
                value={displayAmount}
                onChangeText={handleAmountChange}
              />
            </View>
          </View>

          <TouchableOpacity
            style={[
              styles.submitBtn,
              { backgroundColor: colors.primary },
              submitting && { opacity: 0.5 },
            ]}
            onPress={handleSubmit}
            disabled={submitting}>
            <Text style={styles.submitText}>
              {submitting ? "Menyimpan..." : "Simpan Goal"}
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "flex-end",
  },
  content: { borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: 25 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },
  headerTitle: { fontSize: 20, fontFamily: Fonts.main },
  inputGroup: { marginBottom: 20 },
  label: { fontSize: 14, fontFamily: Fonts.main, marginBottom: 8 },
  input: { borderRadius: 15, padding: 15, fontFamily: Fonts.sub, fontSize: 16 },
  amountContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 15,
    paddingHorizontal: 15,
  },
  currency: { fontSize: 18, fontFamily: Fonts.main, marginRight: 8 },
  amountInput: {
    flex: 1,
    fontSize: 22,
    fontFamily: Fonts.main,
    paddingVertical: 15,
  },
  submitBtn: {
    paddingVertical: 18,
    borderRadius: 15,
    alignItems: "center",
    marginTop: 10,
  },
  submitText: { color: "#FFF", fontFamily: Fonts.main, fontSize: 16 },
});
