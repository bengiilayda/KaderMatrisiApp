import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Modal,
  TextInput,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { COLORS } from '../theme/colors';
import { calculateDestinyMatrix } from '../utils/matrixCalculator';

const STORAGE_KEY = '@kader_records';

export default function HistoryScreen({ navigation }) {
  const [records, setRecords] = useState([]);

  const [createVisible, setCreateVisible] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newBirthDate, setNewBirthDate] = useState('');
  const [newNote, setNewNote] = useState('');

  const [editingItem, setEditingItem] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editNote, setEditNote] = useState('');

  const loadRecords = async () => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      setRecords(data ? JSON.parse(data) : []);
    } catch (error) {
      console.log('Kayit yukleme hatasi:', error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadRecords();
    }, [])
  );

  const persistRecords = async (updated) => {
    setRecords(updated);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const handleCreate = async () => {
    const cleanTitle = newTitle.trim();
    const cleanDate = newBirthDate.trim();
    if (!cleanTitle || !cleanDate) {
      Alert.alert('Eksik Bilgi', 'Baslik ve dogum tarihi (GG.AA.YYYY) zorunludur.');
      return;
    }

    let matrix = { E: '-' };
    const parts = cleanDate.split(/[./-]/);
    if (parts.length === 3) {
      const d = parseInt(parts[0], 10);
      const m = parseInt(parts[1], 10);
      const y = parseInt(parts[2], 10);
      if (!Number.isNaN(d) && !Number.isNaN(m) && !Number.isNaN(y)) {
        matrix = calculateDestinyMatrix(d, m, y);
      }
    }

    const item = {
      id: String(Date.now()),
      title: cleanTitle,
      birthDate: cleanDate,
      note: newNote.trim(),
      matrix,
    };

    await persistRecords([item, ...records]);
    setNewTitle('');
    setNewBirthDate('');
    setNewNote('');
    setCreateVisible(false);
  };

  const handleDelete = (id) => {
    Alert.alert('Kaydi Sil', 'Bu analizi silmek istedigine emin misin?', [
      { text: 'Vazgec', style: 'cancel' },
      {
        text: 'Sil',
        style: 'destructive',
        onPress: async () => {
          const updated = records.filter((item) => item.id !== id);
          await persistRecords(updated);
        },
      },
    ]);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setEditTitle(item.title || '');
    setEditNote(item.note || '');
  };

  const handleUpdate = async () => {
    if (!editTitle.trim() || !editingItem) return;
    const updated = records.map((item) =>
      item.id === editingItem.id
        ? { ...item, title: editTitle.trim(), note: editNote.trim() }
        : item
    );
    await persistRecords(updated);
    setEditingItem(null);
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.headerTitle}>Kayitli Analizler</Text>
        <TouchableOpacity style={styles.addBtn} onPress={() => setCreateVisible(true)}>
          <Text style={styles.addBtnText}>+ Yeni Kayit</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={records}
        keyExtractor={(item, index) => String(item.id ?? index)}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Henuz kaydedilmis bir analiz yok.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('Result', {
                  matrix: item.matrix,
                  title: item.title,
                  birthDate: item.birthDate,
                  fromHistory: true,
                })
              }
            >
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDate}>
                {item.birthDate} • Merkez Arkana: {item?.matrix?.E ?? '-'}
              </Text>
              {item.note ? <Text style={styles.cardNote}>Not: {item.note}</Text> : null}
            </TouchableOpacity>

            <View style={styles.actions}>
              <TouchableOpacity style={styles.editBtn} onPress={() => openEditModal(item)}>
                <Text style={styles.editText}>Duzenle</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.deleteBtn} onPress={() => handleDelete(item.id)}>
                <Text style={styles.deleteText}>Sil</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <Modal visible={createVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Yeni Analiz Kaydi</Text>
            <TextInput
              style={styles.input}
              value={newTitle}
              onChangeText={setNewTitle}
              placeholder="Baslik (or. Kendi Matrisim)"
              placeholderTextColor={COLORS.textMuted}
            />
            <TextInput
              style={styles.input}
              value={newBirthDate}
              onChangeText={setNewBirthDate}
              placeholder="Dogum Tarihi (GG.AA.YYYY)"
              placeholderTextColor={COLORS.textMuted}
            />
            <TextInput
              style={[styles.input, { height: 70 }]}
              value={newNote}
              onChangeText={setNewNote}
              placeholder="Kisisel not (opsiyonel)..."
              placeholderTextColor={COLORS.textMuted}
              multiline
            />
            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setCreateVisible(false)}>
                <Text style={styles.cancelText}>Iptal</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn} onPress={handleCreate}>
                <Text style={styles.saveText}>Ekle</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal visible={Boolean(editingItem)} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Kaydi Guncelle</Text>
            <TextInput
              style={styles.input}
              value={editTitle}
              onChangeText={setEditTitle}
              placeholder="Baslik"
              placeholderTextColor={COLORS.textMuted}
            />
            <TextInput
              style={[styles.input, { height: 70 }]}
              value={editNote}
              onChangeText={setEditNote}
              placeholder="Kisisel not ekle..."
              placeholderTextColor={COLORS.textMuted}
              multiline
            />
            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setEditingItem(null)}>
                <Text style={styles.cancelText}>Iptal</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn} onPress={handleUpdate}>
                <Text style={styles.saveText}>Kaydet</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 4,
  },
  headerTitle: { color: COLORS.text, fontSize: 18, fontWeight: 'bold' },
  addBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 10,
  },
  addBtnText: { color: COLORS.background, fontWeight: 'bold', fontSize: 13 },
  list: { padding: 16 },
  emptyText: { color: COLORS.textMuted, textAlign: 'center', marginTop: 60, fontSize: 15 },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cardTitle: { color: COLORS.text, fontSize: 16, fontWeight: 'bold' },
  cardDate: { color: COLORS.primary, fontSize: 13, marginTop: 4 },
  cardNote: { color: COLORS.textMuted, fontSize: 13, marginTop: 6, fontStyle: 'italic' },
  actions: { flexDirection: 'row', gap: 10, marginTop: 12 },
  editBtn: {
    backgroundColor: COLORS.surfaceLight,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  editText: { color: COLORS.primary, fontWeight: '600' },
  deleteBtn: {
    backgroundColor: 'rgba(252, 129, 129, 0.15)',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  deleteText: { color: COLORS.danger, fontWeight: '600' },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    padding: 24,
  },
  modalCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  modalTitle: { color: COLORS.text, fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
  input: {
    backgroundColor: COLORS.surfaceLight,
    color: COLORS.text,
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  modalActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10 },
  cancelBtn: { paddingVertical: 10, paddingHorizontal: 16 },
  cancelText: { color: COLORS.textMuted, fontWeight: '600' },
  saveBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
  },
  saveText: { color: COLORS.background, fontWeight: 'bold' },
});
