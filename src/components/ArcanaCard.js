import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../theme/colors';
import { getArcanaInfo } from '../data/arcanaData';

export default function ArcanaCard({ title, number, accentColor = COLORS.primary }) {
  const info = getArcanaInfo(number);

  return (
    <View style={[styles.card, { borderLeftColor: accentColor }]}>
      <View style={styles.header}>
        <View style={[styles.badge, { backgroundColor: accentColor }]}>
          <Text style={styles.badgeText}>{number}</Text>
        </View>
        <View style={styles.titleBox}>
          <Text style={styles.position}>{title}</Text>
          <Text style={styles.name}>{info.name} • {info.theme}</Text>
        </View>
      </View>
      <Text style={styles.desc}>{info.desc}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  badge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  badgeText: {
    color: COLORS.background,
    fontWeight: 'bold',
    fontSize: 16,
  },
  titleBox: {
    flex: 1,
  },
  position: {
    color: COLORS.textMuted,
    fontSize: 12,
    fontWeight: '600',
  },
  name: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: 'bold',
  },
  desc: {
    color: COLORS.textMuted,
    fontSize: 13,
    lineHeight: 19,
  },
});