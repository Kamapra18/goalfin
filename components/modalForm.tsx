import { useCategories } from "@/hooks/useCategories";
import { useGoals } from "@/hooks/useGoals";
import { Fonts } from "@/theme/theme";
import { useAppTheme } from "@/theme/themeContext";
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import React, { useEffect, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface ModalFormTransactionProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (data: {
    amount: number;
    type: "income" | "expense";
    category_id: string;
    goal_id?: string | null;
    date: string;
    note?: string | null;
  }) => Promise<void>;
  userId: string;
}

export function ModalFormTransaction({
  visible,
  onClose,
  onSubmit,
  userId,
}: ModalFormTransactionProps) {
  const { colors, theme } = useAppTheme();

  // States
  const [type, setType] = useState<"income" | "expense">("expense");
  const [amount, setAmount] = useState(""); // Nilai asli (angka saja)
  const [displayAmount, setDisplayAmount] = useState(""); // Nilai tampilan (format titik)
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [selectedGoal, setSelectedGoal] = useState<string>("");
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { categories } = useCategories(type);
  const { goals } = useGoals({ userId, includeCompleted: false });

  useEffect(() => {
    if (visible) resetForm();
  }, [visible]);

  useEffect(() => {
    if (categories.length > 0 && !selectedCategory) {
      setSelectedCategory(categories[0].id);
    }
  }, [categories, selectedCategory]);

  const resetForm = () => {
    setType("expense");
    setAmount("");
    setDisplayAmount("");
    setSelectedCategory("");
    setSelectedGoal("");
    setDate(new Date());
    setNote("");
  };

  // Fungsi Format Rupiah Real-time
  const handleAmountChange = (text: string) => {
    const cleanNumber = text.replace(/[^0-9]/g, ""); // Hapus selain angka
    if (cleanNumber === "") {
      setAmount("");
      setDisplayAmount("");
      return;
    }
    setAmount(cleanNumber);
    // Format ke ribuan (titik)
    const formatted = new Intl.NumberFormat("id-ID").format(
      parseInt(cleanNumber)
    );
    setDisplayAmount(formatted);
  };

  const onDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(false); // Sembunyikan picker setelah pilih
    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  const handleSubmit = async () => {
    if (!amount || parseFloat(amount) <= 0) {
      Alert.alert("Error", "Masukkan jumlah yang valid");
      return;
    }
    if (!selectedCategory) {
      Alert.alert("Error", "Pilih kategori");
      return;
    }

    try {
      setSubmitting(true);
      await onSubmit({
        amount: parseFloat(amount),
        type,
        category_id: selectedCategory,
        goal_id: type === "income" && selectedGoal ? selectedGoal : null,
        date: date.toISOString().split("T")[0], // Format YYYY-MM-DD
        note: note.trim() || null,
      });
      Alert.alert("Berhasil", "Transaksi berhasil ditambahkan!");
      onClose();
    } catch (error: any) {
      Alert.alert("Error", error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.modalOverlay}>
        <View
          style={[
            styles.modalContent,
            {
              backgroundColor: theme === "dark" ? "#1A1A1A" : colors.secondary,
            },
          ]}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.text }]}>
              Tambah Transaksi
            </Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={28} color={colors.text} />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Tipe Transaksi */}
            <View style={styles.typeToggle}>
              <TouchableOpacity
                style={[
                  styles.typeButton,
                  type === "income"
                    ? { backgroundColor: "#10B981" }
                    : {
                        backgroundColor: theme === "dark" ? "#333" : "#F5F5F5",
                      },
                ]}
                onPress={() => setType("income")}>
                <Text
                  style={[
                    styles.typeButtonText,
                    { color: type === "income" ? "#FFF" : colors.text },
                  ]}>
                  Pemasukan
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.typeButton,
                  type === "expense"
                    ? { backgroundColor: "#EF4444" }
                    : {
                        backgroundColor: theme === "dark" ? "#333" : "#F5F5F5",
                      },
                ]}
                onPress={() => setType("expense")}>
                <Text
                  style={[
                    styles.typeButtonText,
                    { color: type === "expense" ? "#FFF" : colors.text },
                  ]}>
                  Pengeluaran
                </Text>
              </TouchableOpacity>
            </View>

            {/* Input Jumlah Berformat */}
            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: colors.text }]}>Jumlah</Text>
              <View
                style={[
                  styles.amountInputContainer,
                  {
                    backgroundColor: colors.background,
                    borderColor: colors.background,
                  },
                ]}>
                <Text style={[styles.currencySymbol, { color: colors.accent }]}>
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

            {/* Pilih Tanggal */}
            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: colors.text }]}>
                Tanggal
              </Text>
              <TouchableOpacity
                activeOpacity={0.7}
                style={[
                  styles.dateSelector,
                  { backgroundColor: colors.background },
                ]}
                onPress={() => setShowDatePicker(true)}>
                <Text
                  style={{
                    color: colors.text,
                    fontFamily: Fonts.sub,
                    fontSize: 16,
                  }}>
                  {date.toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </Text>
                <Ionicons
                  name="calendar-outline"
                  size={20}
                  color={colors.primary}
                />
              </TouchableOpacity>

              {showDatePicker && (
                <DateTimePicker
                  value={date}
                  mode="date"
                  display={Platform.OS === "ios" ? "spinner" : "default"}
                  onChange={onDateChange}
                />
              )}
            </View>

            {/* Kategori */}
            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: colors.text }]}>
                Kategori
              </Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {categories.map((cat) => (
                  <TouchableOpacity
                    key={cat.id}
                    style={[
                      styles.categoryChip,
                      {
                        borderColor: cat.color,
                        backgroundColor:
                          selectedCategory === cat.id
                            ? cat.color
                            : "transparent",
                      },
                    ]}
                    onPress={() => setSelectedCategory(cat.id)}>
                    <Text
                      style={[
                        styles.categoryChipText,
                        {
                          color:
                            selectedCategory === cat.id ? "#FFF" : colors.text,
                        },
                      ]}>
                      {cat.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            {/* Catatan */}
            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: colors.text }]}>
                Catatan
              </Text>
              <TextInput
                style={[
                  styles.input,
                  {
                    backgroundColor: colors.background,
                    color: colors.text,
                    borderColor: colors.background,
                  },
                ]}
                placeholder="Tambahkan catatan..."
                placeholderTextColor="#888"
                value={note}
                onChangeText={setNote}
                multiline
              />
            </View>
          </ScrollView>

          <TouchableOpacity
            style={[
              styles.submitButton,
              { backgroundColor: colors.primary },
              submitting && { opacity: 0.5 },
            ]}
            onPress={handleSubmit}
            disabled={submitting}>
            <Text style={styles.submitButtonText}>
              {submitting ? "Menyimpan..." : "Simpan Transaksi"}
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    justifyContent: "flex-end",
  },
  modalContent: {
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 25,
    maxHeight: "90%",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },
  title: { fontSize: 20, fontFamily: Fonts.main },
  typeToggle: { flexDirection: "row", gap: 12, marginBottom: 25 },
  typeButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 15,
    alignItems: "center",
  },
  typeButtonText: { fontSize: 14, fontFamily: Fonts.main },
  inputGroup: { marginBottom: 20 },
  label: { fontSize: 14, fontFamily: Fonts.main, marginBottom: 10 },
  amountInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 15,
    paddingHorizontal: 15,
    borderWidth: 1,
  },
  currencySymbol: { fontSize: 20, fontFamily: Fonts.main, marginRight: 5 },
  amountInput: {
    flex: 1,
    fontSize: 24,
    fontFamily: Fonts.main,
    paddingVertical: 15,
  },
  dateSelector: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: 15,
    paddingHorizontal: 15,
    paddingVertical: 15,
  },
  input: {
    borderRadius: 15,
    paddingHorizontal: 15,
    paddingVertical: 15,
    fontSize: 16,
    fontFamily: Fonts.sub,
    borderWidth: 1,
    minHeight: 80,
    textAlignVertical: "top",
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 2,
    marginRight: 10,
  },
  categoryChipText: { fontSize: 13, fontFamily: Fonts.main },
  submitButton: {
    paddingVertical: 18,
    borderRadius: 15,
    alignItems: "center",
    marginTop: 10,
    elevation: 3,
  },
  submitButtonText: { fontSize: 16, fontFamily: Fonts.main, color: "#FFFFFF" },
});
