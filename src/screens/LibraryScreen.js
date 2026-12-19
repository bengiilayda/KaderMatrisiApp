import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, TextInput, StyleSheet } from 'react-native';
import StarfieldBackground from '../components/StarfieldBackground';
import { COLORS } from '../theme/colors';
import { ARCANA_DATA } from '../data/arcanaData';

const ARCANA_LIST = Object.entries(ARCANA_DATA).map(([num, data]) => ({
  number: Number(num),
  ...data,
}));

export default function LibraryScreen({ navigation }) {
  const [search, setSearch] = useState('');

  const filtered = ARCANA_LIST.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.theme.toLowerCase().includes(search.toLowerCase()) ||
      String(item.number).includes(search)
  );

  return (
    <StarfieldBackground>
      <View style={styles.container}>
        <TextInput
          style={styles.search}
          placeholder="Arkana ara (örn: 8, Adalet, Aşk...)"
          placeholderTextColor={COLORS.textMuted}
          value={search}
          onChangeText={setSearch}
        />
        <FlatList
          data={filtered}
          keyExtractor={(item) => String(item.number)}
          contentContainerStyle={{ paddingBottom: 30 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() =>
                navigation.navigate('ArcanaDetail', {
                  number: item.number,
                  label: '22 Arkana Kütüphanesi',
                })
              }
            >
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{item.number}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.theme}>{item.theme}</Text>
              </View>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
          )}
        />
      </View>
    </StarfieldBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  search: {
    backgroundColor: 'rgba(28, 20, 51, 0.9)',
    color: COLORS.text,
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 14,
  },
  card: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: 'rgba(28, 20, 51, 0.88)',
    borderRadius: 14, padding: 14, marginBottom: 10,
    borderWidth: 1, borderColor: COLORS.border,
  },
  badge: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center',
    marginRight: 12,
  },
  badgeText: { color: COLORS.background, fontWeight: 'bold', fontSize: 16 },
  name: { color: COLORS.text, fontSize: 16, fontWeight: 'bold' },
  theme: { color: COLORS.textMuted, fontSize: 12, marginTop: 2 },
  arrow: { color: COLORS.primary, fontSize: 22, paddingLeft: 8 },
});