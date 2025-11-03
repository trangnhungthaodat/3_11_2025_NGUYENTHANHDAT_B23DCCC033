import React from 'react';
import { Image, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { createNativeStackNavigator } from '@react-navigation/native-stack';



const Stack = createNativeStackNavigator();

// Màn Home: card chứa tiêu đề, mô tả và nút "Xem hồ sơ"
function Home({ navigation }: { navigation: any }) {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.card}>
      <TouchableOpacity style={styles.primaryBtn} onPress={() => navigation.navigate('Profile')}>
          <Text style={styles.primaryText}>Xem hồ sơ</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

function Profile({ navigation }: { navigation: any }) {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.card}>
        <Image
          source={{ uri: 'https://i.pravatar.cc/300?img=12' }}
          style={styles.avatar}
        />
        <Text style={styles.name}>Nguyễn Thành Đạt</Text>
        <Text style={styles.job}>Lập trình viên React Native</Text>

        <View style={styles.contactBox}>
          <Text style={styles.contact}>email@example.com</Text>
          <Text style={styles.contact}>+84 912 345 678</Text>
        </View>

        <TouchableOpacity style={[styles.primaryBtn, { marginTop: 16 }]} onPress={() => navigation.goBack()}>
          <Text style={styles.primaryText}>Quay lại</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

export default function Bai8() {
  return (
    <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="Profile" component={Profile} />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f2f6fb',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 18,
  },

  card: {
    width: '100%',
    maxWidth: 520,
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 6,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#556',
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 20,
  },

  // Avatar + thông tin profile
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 60,
    marginBottom: 12,
  },
  name: { fontSize: 18, fontWeight: '700', marginBottom: 4, textAlign: 'center' },
  job: { fontSize: 14, color: '#556', marginBottom: 12, textAlign: 'center' },
  contactBox: {
    width: '100%',
    borderTopWidth: 1,
    borderTopColor: '#eef3fb',
    paddingTop: 12,
    alignItems: 'center',
  },
  contact: { fontSize: 14, color: '#1976d2', marginBottom: 4 },

  // Nút chính
  primaryBtn: {
    marginTop: 8,
    backgroundColor: '#1976d2',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  primaryText: { color: '#fff', fontWeight: '700' },
});