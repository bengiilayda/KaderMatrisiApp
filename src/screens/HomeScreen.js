import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Alert,
} from 'react-native';
import StarfieldBackground from '../components/StarfieldBackground';
import { COLORS } from '../theme/colors';
import { calculateDestinyMatrix } from '../utils/matrixCalculator';

const COSMIC_MESSAGES_TR = [
  'Sorular sormaktan cekinme; merak bugun dogru kapiyi acar.',
  'Sinirlarini netlestirdiginde hem enerjin hem iliskin sadelesir.',
  'Acele etmek yerine ritmini koru; kucuk adimlar kalici sonuc verir.',
  'Gecmisin yukunu analiz etmek icin degil, anlamak icin bak.',
  'Sezgilerin gurultuden degil, sukunetten konusur.',
  'Bugun bitirdigin tek bir is, yarin daginikligini toplar.',
];

function getDailyCosmicMessage() {
  const now = new Date();
  const dayKey =
    now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
  return COSMIC_MESSAGES_TR[dayKey % COSMIC_MESSAGES_TR.length];
}

export default function HomeScreen({ navigation, userName = 'Bengisu Ilayda' }) {
  const [label, setLabel] = useState('');
  const [day, setDay] = useState('05');
  const [month, setMonth] = useState('01');
  const [year, setYear] = useState('2005');
  const [cosmicMessage, setCosmicMessage] = useState(getDailyCosmicMessage);
  const [quoteSource, setQuoteSource] = useState('Yerel Yedek');

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);

    fetch('https://zenquotes.io/api/today', { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !Array.isArray(data) || !data[0]?.q) return;
        setCosmicMessage(getDailyCosmicMessage());
        setQuoteSource('API + TR Yedek');
      })
      .catch(() => {
        if (active) {
          setCosmicMessage(getDailyCosmicMessage());
          setQuoteSource('Yerel Yedek');
        }
      })
      .finally(() => clearTimeout(timer));

    return () => {
      active = false;
      clearTimeout(timer);
      controller.abort();
    };
  }, []);

  const handleCalculate = () => {
    const d = parseInt(day.trim(), 10);
    const m = parseInt(month.trim(), 10);
    const y = parseInt(year.trim(), 10);

    if (
      Number.isNaN(d) ||
      Number.isNaN(m) ||
      Number.isNaN(y) ||
      d < 1 ||
      d > 31 ||
      m < 1 ||
      m > 12 ||
      y < 1900 ||
      y > 2100
    ) {
      Alert.alert('Tarih Hatasi', 'Lutfen gecerli bir Gun, Ay ve Yil gir.');
      return;
    }

    const matrix = calculateDestinyMatrix(d, m, y);
    navigation.navigate('Result', {
      title: label.trim() || 'Kendi Matrisim',
      birthDate: String(d).padStart(2, '0') + '.' + String(m).padStart(2, '0') + '.' + y,
      matrix,
    });
  };

  return (
    <StarfieldBackground>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.headerTitle}>Kaderim</Text>

        <Text style={styles.greeting}>Merhaba, {userName}</Text>
        <Text style={styles.subtitle}>
          Dogum tarihini girerek Kader Matrisini hesapla.
        </Text>

        <View style={styles.quoteCard}>
          <View style={styles.quoteHeader}>
            <Text style={styles.quoteTitle}>Gunun Kozmik Mesaji</Text>
            <Text style={styles.quoteSource}>{quoteSource}</Text>
          </View>
          <Text style={styles.quoteText}>"{cosmicMessage}"</Text>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.inputLabel}>Kisi / Analiz Adi</Text>
          <TextInput
            style={styles.input}
            value={label}
            onChangeText={setLabel}
            placeholder="Orn: Kendi Matrisim"
            placeholderTextColor={COLORS.textMuted}
          />

          <View style={styles.dmyRow}>
            <View style={styles.dmyCol}>
              <Text style={styles.inputLabel}>Gun</Text>
              <TextInput
                style={styles.input}
                value={day}
                onChangeText={setDay}
                keyboardType="number-pad"
                maxLength={2}
                placeholder="05"
                placeholderTextColor={COLORS.textMuted}
              />
            </View>
            <View style={styles.dmyCol}>
              <Text style={styles.inputLabel}>Ay</Text>
              <TextInput
                style={styles.input}
                value={month}
                onChangeText={setMonth}
                keyboardType="number-pad"
                maxLength={2}
                placeholder="01"
                placeholderTextColor={COLORS.textMuted}
              />
            </View>
            <View style={[styles.dmyCol, styles.yearCol]}>
              <Text style={styles.inputLabel}>Yil</Text>
              <TextInput
                style={styles.input}
                value={year}
                onChangeText={setYear}
                keyboardType="number-pad"
                maxLength={4}
                placeholder="2005"
                placeholderTextColor={COLORS.textMuted}
              />
            </View>
          </View>

          <TouchableOpacity style={styles.calcBtn} onPress={handleCalculate}>
            <Text style={styles.calcBtnText}>Matrisi Hesapla</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </StarfieldBackground>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingBottom: 36 },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: COLORS.text, marginBottom: 14 },
  greeting: { fontSize: 24, fontWeight: 'bold', color: COLORS.text },
  subtitle: { color: COLORS.textMuted, fontSize: 13, marginTop: 4, marginBottom: 14 },
  quoteCard: {
    backgroundColor: 'rgba(28, 20, 51, 0.92)',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 16,
  },
  quoteHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  quoteTitle: { color: '#D6BCFA', fontWeight: '700', fontSize: 13.5 },
  quoteSource: { color: COLORS.textMuted, fontSize: 11 },
  quoteText: { color: COLORS.text, fontStyle: 'italic', fontSize: 13.5 },
  formCard: {
    backgroundColor: 'rgba(28, 20, 51, 0.92)',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  inputLabel: { color: COLORS.textMuted, fontSize: 12, marginTop: 8, marginBottom: 4 },
  input: {
    backgroundColor: '#110B22',
    color: COLORS.text,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  dmyRow: { flexDirection: 'row', gap: 8 },
  dmyCol: { flex: 1 },
  yearCol: { flex: 1.4 },
  calcBtn: {
    backgroundColor: '#C5B3F5',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 18,
  },
  calcBtnText: { color: '#160E29', fontWeight: 'bold', fontSize: 15 },
});
