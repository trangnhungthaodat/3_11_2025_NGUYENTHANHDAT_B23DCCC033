import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import {
    Alert,
    FlatList,
    Keyboard,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Student = {
  id: string;
  name: string;
  age?: number;
  major?: string;
};

const Stack = createNativeStackNavigator();

function StudentList({ navigation }: { navigation: any }) {
  const [students, setStudents] = useState<Student[]>([
    { id: '1', name: 'Nguyễn Văn A', age: 20, major: 'CNTT' },
    { id: '2', name: 'Trần Thị B', age: 21, major: 'Kinh tế' },
  ]);

  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [major, setMajor] = useState('');

  // Thêm sinh viên mới
  const addStudent = () => {
    const trimmed = name.trim();
    if (!trimmed) {
      Alert.alert('Lỗi', 'Vui lòng nhập tên sinh viên.');
      return;
    }
    const id = String(Date.now());
    const newStudent: Student = {
      id,
      name: trimmed,
      age: age ? Number(age) : undefined,
      major: major ? major.trim() : undefined,
    };
    setStudents((s) => [newStudent, ...s]);
    setName('');
    setAge('');
    setMajor('');
    Keyboard.dismiss();
  };

  // Xóa sinh viên với xác nhận
  const removeStudent = (id: string) => {
    Alert.alert('Xác nhận', 'Bạn có muốn xóa sinh viên này?', [
      { text: 'Hủy', style: 'cancel' },
      { text: 'Xóa', style: 'destructive', onPress: () => setStudents((s) => s.filter((st) => st.id !== id)) },
    ]);
  };

  // Render item: mỗi item là 1 card nhỏ
  const renderItem = ({ item }: { item: Student }) => (
    <TouchableOpacity
      style={styles.studentCard}
      onPress={() => navigation.navigate('Detail', { student: item })}
      onLongPress={() => removeStudent(item.id)}
      activeOpacity={0.9}
    >
      <View style={{ flex: 1 }}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemSub}>{item.major ?? 'Chưa có ngành'} • {item.age ? `${item.age} tuổi` : 'Tuổi chưa rõ'}</Text>
      </View>
      <Text style={styles.chev}>›</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.screenCenter} keyboardShouldPersistTaps="handled">
        {/* Card chính: tiêu đề + form */}
        <View style={styles.mainCard}>
          <Text style={styles.title}>Danh sách sinh viên</Text>

          <View style={styles.formCard}>
            <Text style={styles.cardTitle}>Thêm sinh viên mới</Text>

            <TextInput
              style={styles.input}
              placeholder="Họ và tên"
              placeholderTextColor="#9aa6b2"
              value={name}
              onChangeText={setName}
            />
            <TextInput
              style={styles.input}
              placeholder="Tuổi (số)"
              placeholderTextColor="#9aa6b2"
              keyboardType="numeric"
              value={age}
              onChangeText={setAge}
            />
            <TextInput
              style={styles.input}
              placeholder="Ngành"
              placeholderTextColor="#9aa6b2"
              value={major}
              onChangeText={setMajor}
            />

            <View style={styles.row}>
              <TouchableOpacity style={styles.primaryBtn} onPress={addStudent}>
                <Text style={styles.primaryText}>Thêm</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Card danh sách: chứa FlatList với maxHeight */}
          <View style={styles.listCard}>
            <Text style={styles.cardTitle}>Danh sách</Text>

            {students.length === 0 ? (
              <View style={styles.empty}>
                <Text style={styles.emptyText}>Chưa có sinh viên</Text>
              </View>
            ) : (
              <FlatList
                data={students}
                keyExtractor={(i) => i.id}
                renderItem={renderItem}
                contentContainerStyle={styles.list}
                style={styles.listWrapper}
              />
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function StudentDetail({ route, navigation }: { route: any; navigation: any }) {
  const student: Student = route.params?.student;

  if (!student) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.center}>
          <Text style={styles.title}>Không tìm thấy sinh viên</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.screenCenter}>
        <View style={styles.detailCard}>
          <Text style={styles.detailName}>{student.name}</Text>
          <Text style={styles.detailText}>Tuổi: {student.age ?? 'Không rõ'}</Text>
          <Text style={styles.detailText}>Ngành: {student.major ?? 'Không rõ'}</Text>

          <View style={styles.row}>
            <TouchableOpacity style={styles.primaryBtn} onPress={() => navigation.goBack()}>
              <Text style={styles.primaryText}>Quay lại</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

/* Export stack navigator */
export default function Bai10() {
  return (
    <Stack.Navigator initialRouteName="List">
      <Stack.Screen name="List" component={StudentList} options={{ title: 'Danh sách SV' }} />
      <Stack.Screen name="Detail" component={StudentDetail} options={{ title: 'Chi tiết SV' }} />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f2f6fb' },
  screenCenter: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 18 },

  // Card chính chứa title + nội dung
  mainCard: {
    width: '100%',
    maxWidth: 720,
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 6,
  },

  title: { fontSize: 20, fontWeight: '700', marginBottom: 12, textAlign: 'center' },

  // Form nằm trong 1 card nhỏ
  formCard: {
    backgroundColor: '#fbfdff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#eef3fb',
  },
  cardTitle: { fontSize: 16, fontWeight: '700', marginBottom: 8 },

  input: {
    borderWidth: 1,
    borderColor: '#e3e8ef',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 8,
    fontSize: 15,
    color: '#1b2b3b',
    backgroundColor: '#fff',
  },

  row: { flexDirection: 'row', justifyContent: 'flex-end' },
  primaryBtn: {
    backgroundColor: '#1976d2',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 8,
  },
  primaryText: { color: '#fff', fontWeight: '700' },

  // Card chứa list với chiều cao tối đa
  listCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#eef3fb',
    maxHeight: 360,
  },
  listWrapper: {
    width: '100%',
  },
  list: {
    paddingBottom: 6,
  },

  // Mỗi item là 1 card nhỏ
  studentCard: {
    backgroundColor: '#fbfdff',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 14,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#eef3fb',
  },
  itemName: { fontSize: 16, fontWeight: '600', color: '#102a43' },
  itemSub: { fontSize: 13, color: '#6b7a88', marginTop: 4 },
  chev: { fontSize: 22, color: '#c2cbe0' },

  empty: { paddingVertical: 12, alignItems: 'center' },
  emptyText: { color: '#9aa6b2' },

  // Card chi tiết
  detailCard: {
    width: '100%',
    maxWidth: 520,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 4,
    alignSelf: 'center',
  },
  detailName: { fontSize: 20, fontWeight: '700', marginBottom: 8 },
  detailText: { fontSize: 15, color: '#333', marginBottom: 6 },

  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});