import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = '@kadermatrisi_history_v1';

export async function getHistoryItems() {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export async function addHistoryItem(item) {
  const list = await getHistoryItems();
  const next = [
    {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: item.title || 'Matris Kaydı',
      birthDate: item.birthDate || '',
      type: item.type || 'personal',
      note: item.note || '',
      matrix: item.matrix ?? null,
      createdAt: item.createdAt || new Date().toISOString(),
    },
    ...list,
  ];
  await AsyncStorage.setItem(KEY, JSON.stringify(next));
  return next;
}

export async function updateHistoryItem(id, updates) {
  const list = await getHistoryItems();
  const next = list.map((x) => (x.id === id ? { ...x, ...updates } : x));
  await AsyncStorage.setItem(KEY, JSON.stringify(next));
  return next;
}

export async function deleteHistoryItem(id) {
  const list = await getHistoryItems();
  const next = list.filter((x) => x.id !== id);
  await AsyncStorage.setItem(KEY, JSON.stringify(next));
  return next;
}