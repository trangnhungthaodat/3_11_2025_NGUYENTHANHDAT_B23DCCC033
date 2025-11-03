import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Keyboard,
} from 'react-native';

type Todo = { id: string; text: string };

export default function Bai7() {
  // state cho input và danh sách
  const [text, setText] = useState('');
  const [todos, setTodos] = useState<Todo[]>([]);

  const addTodo = () => {
    const trimmed = text.trim();
    if (!trimmed) {
      Alert.alert('Lỗi', 'Vui lòng nhập công việc.');
      return;
    }
    const newTodo: Todo = { id: String(Date.now()), text: trimmed };
    setTodos((s) => [newTodo, ...s]);
    setText('');
    Keyboard.dismiss();
  };

  const removeTodo = (id: string) => {
    setTodos((s) => s.filter((t) => t.id !== id));
  };

  // Render 1 item trong FlatList
  const renderItem = ({ item }: { item: Todo }) => (
    <View style={styles.item}>
      <Text style={styles.itemText}>{item.text}</Text>

      {/* Nút X: xóa ngay khi ấn */}
      <TouchableOpacity
        onPress={() => removeTodo(item.id)}
        style={styles.deleteBtn}
        accessibilityLabel="Xóa công việc"
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Text style={styles.deleteText}>X</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        behavior={Platform.select({ ios: 'padding', android: undefined })}
        style={styles.flex}
      >
        {/* Dùng View thay vì ScrollView để tránh chặn touch trên nút X */}
        <View style={styles.center}>
          <View style={styles.card}>
            <Text style={styles.title}>Danh sách công việc</Text>

            <View style={styles.inputRow}>
              <TextInput
                style={styles.input}
                placeholder="Nhập công việc mới"
                placeholderTextColor="#9aa6b2"
                value={text}
                onChangeText={setText}
                onSubmitEditing={addTodo}
                returnKeyType="done"
              />
              <TouchableOpacity style={styles.addBtn} onPress={addTodo}>
                <Text style={styles.addBtnText}>Thêm</Text>
              </TouchableOpacity>
            </View>

            {todos.length === 0 ? (
              <View style={styles.empty}>
                <Text style={styles.emptyText}>Chưa có công việc</Text>
              </View>
            ) : (
              <FlatList
                data={todos}
                keyExtractor={(i) => i.id}
                renderItem={renderItem}
                contentContainerStyle={styles.list}
                style={styles.listWrapper}
              />
            )}
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// Styles 
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f2f6fb' },
  flex: { flex: 1 },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  // Card chứa form và list
  card: {
    width: '100%',
    maxWidth: 720,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 4,
  },

  title: { fontSize: 18, fontWeight: '700', marginBottom: 12, textAlign: 'center' },

  // Hàng input + nút
  inputRow: {
    width: '100%',
    flexDirection: 'row',
    marginBottom: 12,
  },
  input: {
    flex: 1,
    maxWidth: 560,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e3e8ef',
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: '#1b2b3b',
  },
  addBtn: {
    marginLeft: 10,
    backgroundColor: '#1976d2',
    paddingHorizontal: 14,
    justifyContent: 'center',
    borderRadius: 8,
    minWidth: 72,
  },
  addBtnText: { color: '#fff', fontWeight: '700' },

  // Danh sách trong card, giới hạn chiều cao để không tràn
  listWrapper: {
    width: '100%',
    maxHeight: 360,
  },
  list: {
    paddingTop: 6,
    paddingBottom: 6,
  },

  // Item
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#eef3fb',
    justifyContent: 'space-between',
  },
  itemText: { fontSize: 15, color: '#1b2b3b', flex: 1, marginRight: 8 },

  // Nút Xóa
  deleteBtn: {
    backgroundColor: '#ffecec',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  deleteText: { color: '#d32f2f', fontWeight: '700' },

  // Thông báo rỗng
  empty: { marginTop: 8, alignItems: 'center' },
  emptyText: { color: '#9aa6b2' },
});