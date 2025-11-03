import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function Bai6() {
  // state lưu màu
  const [bgColor, setBgColor] = useState<string>('#f7fbff');

  // tạo mã hex ngẫu nhiên 
  const randomHex = () =>
    `#${Math.floor(Math.random() * 0xffffff)
      .toString(16)
      .padStart(6, '0')
      .toUpperCase()}`;

  // handler đổi màu
  const changeColor = () => setBgColor(randomHex());

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Ô vuông hiển thị màu hiện tại */}
        <View style={[styles.colorBlock, { backgroundColor: bgColor }]} />
        {/* Nút đổi màu */}
        <TouchableOpacity style={styles.button} onPress={changeColor}>
          <Text style={styles.buttonText}>Đổi màu</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7fbff', 
  },
  content: {
    flex: 1,
    justifyContent: 'center', 
    alignItems: 'center', 
    padding: 20,
  },
  colorBlock: {
    width: 220, 
    height: 220,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 24,
  },
  button: {
    backgroundColor: '#1976d2',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: { color: '#fff', fontWeight: '700' },
});