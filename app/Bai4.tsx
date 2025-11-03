import { Image } from 'expo-image';
import React from 'react';
import { Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Bai4() {
  const handleEmail = () => Linking.openURL('mailto:dung@example.com');
  const handlePhone = () => Linking.openURL('tel:+84123456789');

  return (
    <View style={styles.screen}>
      <View style={styles.card}>
        <Image
          source={{ uri: 'https://i.pravatar.cc/300?img=12' }}
          style={styles.avatar}
        />
        <Text style={styles.name}>Nguyễn Thành Đạt</Text>
        <Text style={styles.job}>Lập trình viên React Native</Text>

        <TouchableOpacity onPress={handleEmail} activeOpacity={0.7}>
          <Text style={styles.contact}>thanhdatnguyen1182005@gmail.com</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={handlePhone} activeOpacity={0.7}>
          <Text style={styles.contact}>+84 123 456 789</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f2f6fb',
  },
  card: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#fff',
    borderRadius: 14,
    paddingVertical: 28,
    paddingHorizontal: 20,
    alignItems: 'center',
    // shadow (iOS)
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    // elevation (Android)
    elevation: 6,
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 110 / 2,
    marginBottom: 14,
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 6,
  },
  job: {
    fontSize: 14,
    color: '#556',
    marginBottom: 12,
  },
  contact: {
    fontSize: 14,
    color: '#1a73e8',
    marginTop: 6,
  },
});