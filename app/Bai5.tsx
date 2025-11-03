import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ScrollView,
} from 'react-native';

export default function Bai5() {
  // state lưu giá trị input và kết quả
  const [toan, setToan] = useState('');
  const [ly, setLy] = useState('');
  const [hoa, setHoa] = useState('');
  const [avg, setAvg] = useState<number | null>(null);

  const parseScore = (s: string) => {
    const n = parseFloat(s.replace(',', '.'));
    return Number.isFinite(n) ? n : NaN;
  };

  // Tính trung bình
  const onCalculate = () => {
    const a = parseScore(toan);
    const b = parseScore(ly);
    const c = parseScore(hoa);

    if (isNaN(a) || isNaN(b) || isNaN(c)) {
      Alert.alert('Lỗi', 'Vui lòng nhập 3 điểm hợp lệ (số).');
      setAvg(null);
      return;
    }

    const average = (a + b + c) / 3;
    setAvg(Math.round(average * 100) / 100); // giữ 2 chữ số thập phân
  };

  return (
    // SafeAreaView + KeyboardAvoidingView + ScrollView 
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.select({ ios: 'padding', android: undefined })}
        keyboardVerticalOffset={Platform.select({ ios: 10, android: 0 })}
      >
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <View style={styles.card}>
            <Text style={styles.title}>Tính điểm trung bình</Text>

            <TextInput
              style={styles.input}
              placeholder="Điểm Toán"
              placeholderTextColor="#9aa6b2"
              keyboardType="numeric"
              value={toan}
              onChangeText={setToan}
            />
            <TextInput
              style={styles.input}
              placeholder="Điểm Lý"
              placeholderTextColor="#9aa6b2"
              keyboardType="numeric"
              value={ly}
              onChangeText={setLy}
            />
            <TextInput
              style={styles.input}
              placeholder="Điểm Hóa"
              placeholderTextColor="#9aa6b2"
              keyboardType="numeric"
              value={hoa}
              onChangeText={setHoa}
            />

            <View style={styles.row}>
              <TouchableOpacity style={styles.button} onPress={onCalculate}>
                <Text style={styles.buttonText}>Tính</Text>
              </TouchableOpacity>
            </View>

            {avg !== null && (
              <View style={styles.result}>
                <Text style={styles.resultText}>Điểm trung bình: {avg.toFixed(2)}</Text>
              </View>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// Styles cho layout card, input, nút
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f7fbff' },
  flex: { flex: 1 },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 420, // giới hạn chiều rộng trên màn lớn
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 14,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#e3e8ef',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginBottom: 10,
    fontSize: 16,
    color: '#1b2b3b',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  button: {
    flex: 1,
    backgroundColor: '#1976d2',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
  result: {
    marginTop: 14,
    padding: 12,
    backgroundColor: '#f0f8ff',
    borderRadius: 8,
    alignItems: 'center',
  },
  resultText: {
    fontSize: 16,
    fontWeight: '700',
  },
});