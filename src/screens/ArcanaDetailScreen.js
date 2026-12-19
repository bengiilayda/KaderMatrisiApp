import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import StarfieldBackground from '../components/StarfieldBackground';
import { COLORS } from '../theme/colors';
import { getArcanaInfo, getNodeContextNote } from '../data/arcanaData';

export default function ArcanaDetailScreen({ route }) {
  const { number, label, nodeKey } = route.params || {};
  const info = getArcanaInfo(number);
  const contextNote = getNodeContextNote ? getNodeContextNote(nodeKey) : null;

  const Section = ({ title, content, borderColor = COLORS.border }) => (
    <View style={[styles.card, { borderLeftColor: borderColor }]}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Text style={styles.sectionText}>{content}</Text>
    </View>
  );

  return (
    <StarfieldBackground>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.headerBox}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{number}</Text>
          </View>
          <Text style={styles.title}>{info.name}</Text>
          <Text style={styles.subtitle}>{info.theme}</Text>
          {label ? <Text style={styles.labelTag}>Konum: {label}</Text> : null}
        </View>

        {contextNote ? (
          <Section
            title="📍 Bu Noktanın Matristeki Yeri"
            content={contextNote}
            borderColor="#38B2AC"
          />
        ) : null}

        <Section title="✦ Genel Anlamı" content={info.desc} borderColor={COLORS.accent} />
        <Section title="☀ Güçlü (Pozitif) Yönler" content={info.light} borderColor="#68D391" />
        <Section title="🌑 Gölge (Negatif) Yönler" content={info.shadow} borderColor="#FC8181" />
        <Section title="♥ Aşk ve İlişkilerdeki Yansıması" content={info.love} borderColor="#F687B3" />
        <Section title="💰 Kariyer ve Para Potansiyeli" content={info.money} borderColor="#63B3ED" />
        <Section title="🧘 Ruhsal Gelişim" content={info.chakra} borderColor="#B794F6" />
        <Section title="⚖ Dengeleme Önerisi" content={info.balance} borderColor="#F6E05E" />
      </ScrollView>
    </StarfieldBackground>
  );
}

const styles = StyleSheet.create({
  content: { padding: 18, paddingBottom: 40 },
  headerBox: { alignItems: 'center', marginBottom: 18 },
  badge: {
    width: 68, height: 68, borderRadius: 34,
    backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: '#FFFFFF', marginBottom: 10,
  },
  badgeText: { fontSize: 28, fontWeight: 'bold', color: COLORS.background },
  title: { fontSize: 26, fontWeight: 'bold', color: COLORS.text },
  subtitle: { fontSize: 14, color: COLORS.accent, marginTop: 4 },
  labelTag: { fontSize: 12, color: COLORS.textMuted, marginTop: 6 },
  card: {
    backgroundColor: 'rgba(28, 20, 51, 0.88)',
    borderRadius: 14, padding: 14, marginBottom: 12,
    borderWidth: 1, borderColor: COLORS.border, borderLeftWidth: 4,
  },
  sectionTitle: { fontSize: 15, fontWeight: 'bold', color: COLORS.text, marginBottom: 6 },
  sectionText: { fontSize: 13.5, color: COLORS.textMuted, lineHeight: 20 },
});