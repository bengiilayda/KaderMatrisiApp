import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Modal,
  TextInput,
  StyleSheet,
  Alert,
} from 'react-native';
import StarfieldBackground from '../components/StarfieldBackground';
import MatrixChart from '../components/MatrixChart';
import { COLORS } from '../theme/colors';
import {
  calculateDestinyMatrix,
  calculateCompatibility,
} from '../utils/matrixCalculator';
import { getArcanaInfo } from '../data/arcanaData';

const BACKGROUND_HEARTS = [
  { top: '7%', left: '8%', size: 22, opacity: 0.14, rotate: '-18deg', color: '#F687B3' },
  { top: '14%', right: '10%', size: 30, opacity: 0.11, rotate: '16deg', color: '#D6BCFA' },
  { top: '26%', left: '72%', size: 18, opacity: 0.13, rotate: '-10deg', color: '#FC8181' },
  { top: '34%', left: '14%', size: 34, opacity: 0.09, rotate: '22deg', color: '#B794F6' },
  { top: '46%', right: '7%', size: 24, opacity: 0.13, rotate: '-20deg', color: '#F687B3' },
  { top: '57%', left: '6%', size: 28, opacity: 0.11, rotate: '12deg', color: '#E9D8FD' },
  { top: '68%', right: '18%', size: 36, opacity: 0.08, rotate: '-14deg', color: '#F687B3' },
  { top: '79%', left: '22%', size: 20, opacity: 0.14, rotate: '18deg', color: '#FC8181' },
  { top: '88%', right: '9%', size: 26, opacity: 0.1, rotate: '-22deg', color: '#D6BCFA' },
];

const EMPTY_ARCANA = {
  name: 'Bilinmeyen Arkana',
  desc: '',
  love: '',
  money: '',
  chakra: '',
};

function safeArcanaInfo(num) {
  const info = getArcanaInfo(num);
  return info && typeof info === 'object' ? { ...EMPTY_ARCANA, ...info } : EMPTY_ARCANA;
}

function parseDMYParts(dayText, monthText, yearText) {
  const dayValue = String(dayText ?? '').trim();
  const monthValue = String(monthText ?? '').trim();
  const yearValue = String(yearText ?? '').trim();

  if (
    !/^\d{1,2}$/.test(dayValue) ||
    !/^\d{1,2}$/.test(monthValue) ||
    !/^\d{4}$/.test(yearValue)
  ) {
    return null;
  }

  const day = Number(dayValue);
  const month = Number(monthValue);
  const year = Number(yearValue);

  if (
    day < 1 ||
    day > 31 ||
    month < 1 ||
    month > 12 ||
    year < 1900 ||
    year > 2100
  ) {
    return null;
  }

  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  return { day, month, year };
}

function classifyRelationship(m1, m2, unifiedMatrix) {
  const pairCenter = unifiedMatrix.E;
  const pairKarma = unifiedMatrix.D;
  const pairLove = unifiedMatrix.lovePoint;
  const pairMoney = unifiedMatrix.moneyPoint;
  const pairComm = unifiedMatrix.B;

  const sameCenter = m1.E === m2.E;
  const sameKarma = m1.D === m2.D;

  const mirrorAxes =
    (m1.A === m2.C && m1.C === m2.A) ||
    (m1.B === m2.D && m1.D === m2.B);

  const karmaSet = new Set([8, 12, 13, 15, 16, 20]);
  const twinSet = new Set([6, 14, 17, 19, 21]);
  const flameSet = new Set([1, 7, 11, 15, 16, 19]);

  let type = 'Dönüşüm & Öğrenme Bağı';
  let badgeColor = '#B794F6';
  let summary =
    'İki farklı yaşam dersinin birbirini tamamladığı, iletişim ve sınır dengesiyle olgunlaşan bir bağlantı.';

  if (sameCenter && (sameKarma || mirrorAxes)) {
    type = 'Ruh İkizi (Ayna Frekansı)';
    badgeColor = '#F6E05E';
    summary =
      'Merkez ve eksenlerde yüksek ayna etkisi var. Güçlü yanlar kadar gölge tetiklenmeler de hızlı görünür.';
  } else if (
    karmaSet.has(pairKarma) ||
    karmaSet.has(m1.D) ||
    karmaSet.has(m2.D)
  ) {
    type = 'Karmik Bağ';
    badgeColor = '#FC8181';
    summary =
      'Geçmişten taşınan dersleri, hesaplaşmaları ve sınır koyma sınavlarını hızla görünür kılan bağ.';
  } else if (
    flameSet.has(pairCenter) ||
    (flameSet.has(m1.E) && flameSet.has(m2.E))
  ) {
    type = 'Ruh Ateşi (Katalizör Bağ)';
    badgeColor = '#F6AD55';
    summary =
      'Yüksek çekim, tutku ve ani sıçramalar üretir; dengelenmezse tükenmişlik veya güç savaşı yaratabilir.';
  } else if (twinSet.has(pairLove) || twinSet.has(pairCenter)) {
    type = 'Ruh Eşi (Uyum & Şifa Bağı)';
    badgeColor = '#68D391';
    summary =
      'Duygusal güven, birlikte büyüme ve gündelik hayatta sürdürülebilir uyum potansiyeli taşır.';
  }

  const score = Math.min(
    98,
    Math.max(
      52,
      64 +
        (sameCenter ? 14 : 0) +
        (m1.lovePoint === m2.lovePoint ? 8 : 0) +
        (pairLove === 6 || pairLove === 14 || pairLove === 19 ? 8 : 0) +
        (karmaSet.has(pairKarma) ? -4 : 4)
    )
  );

  return {
    type,
    badgeColor,
    summary,
    score,
    pairCenter,
    pairKarma,
    pairLove,
    pairMoney,
    pairComm,
  };
}

export default function CompatibilityScreen({ navigation }) {
  const [modalVisible, setModalVisible] = useState(false);

  const [name1, setName1] = useState('');
  const [day1, setDay1] = useState('');
  const [month1, setMonth1] = useState('');
  const [year1, setYear1] = useState('');

  const [name2, setName2] = useState('');
  const [day2, setDay2] = useState('');
  const [month2, setMonth2] = useState('');
  const [year2, setYear2] = useState('');

  const [pairData, setPairData] = useState(null);

  const handleCalculate = () => {
    const p1 = parseDMYParts(day1, month1, year1);
    const p2 = parseDMYParts(day2, month2, year2);

    if (!p1 || !p2) {
      Alert.alert(
        'Geçersiz Tarih',
        'Lütfen iki kişinin doğum tarihini de GG / AA / YYYY biçiminde ve geçerli bir takvim tarihi olarak gir.'
      );
      return;
    }

    try {
      const m1 = calculateDestinyMatrix(p1.day, p1.month, p1.year);
      const m2 = calculateDestinyMatrix(p2.day, p2.month, p2.year);

      const compatibility = calculateCompatibility(m1, m2);
      const compositeMatrix = compatibility?.jointMatrix;

      const requiredKeys = [
        'A',
        'B',
        'C',
        'D',
        'E',
        'lovePoint',
        'moneyPoint',
        'channelBalance',
      ];
      const isValid =
        compositeMatrix &&
        requiredKeys.every((key) => Number.isFinite(compositeMatrix[key]));

      if (!isValid) {
        throw new Error(
          'Ortak ilişki matrisi eksik veya geçersiz oluşturuldu.'
        );
      }

      const normalizedMatrix = {
        ...compositeMatrix,
        karmicTail: Array.isArray(compositeMatrix.karmicTail)
          ? compositeMatrix.karmicTail
          : [
              compositeMatrix.D,
              compositeMatrix.D2,
              compositeMatrix.D1,
            ].filter((v) => Number.isFinite(v)),
      };

      const analysis = classifyRelationship(m1, m2, normalizedMatrix);

      setPairData({
        label1: name1.trim() || '1. Kişi',
        label2: name2.trim() || '2. Kişi',
        dateLabel1: `${String(p1.day).padStart(2, '0')}.${String(
          p1.month
        ).padStart(2, '0')}.${p1.year}`,
        dateLabel2: `${String(p2.day).padStart(2, '0')}.${String(
          p2.month
        ).padStart(2, '0')}.${p2.year}`,
        m1,
        m2,
        compositeMatrix: normalizedMatrix,
        analysis,
      });

      setModalVisible(false);
    } catch (error) {
      console.error('İlişki matrisi hesaplama hatası:', error);
      Alert.alert(
        'Hesaplama Hatası',
        error?.message ||
          'İlişki matrisi hesaplanırken beklenmeyen bir hata oluştu.'
      );
    }
  };

  const openDetail = (number, label, nodeKey = null) => {
    navigation.navigate('ArcanaDetail', {
      number,
      label,
      nodeKey,
    });
  };

  const cards = useMemo(() => {
    if (!pairData) return [];

    const { m1, m2, analysis, compositeMatrix } = pairData;

    const cInfo = safeArcanaInfo(analysis.pairCenter);
    const lInfo = safeArcanaInfo(analysis.pairLove);
    const commInfo = safeArcanaInfo(analysis.pairComm);
    const moneyInfo = safeArcanaInfo(analysis.pairMoney);
    const kInfo = safeArcanaInfo(analysis.pairKarma);

    const tailText =
      compositeMatrix.karmicTail.length > 0
        ? ` • Kuyruk: ${compositeMatrix.karmicTail.join('-')}`
        : '';

    return [
      {
        id: 'center',
        title: 'İlişkinin Merkez Enerjisi',
        num: analysis.pairCenter,
        sub: `${m1.E} + ${m2.E} → ${cInfo.name}`,
        desc: cInfo.desc,
        color: '#F6E05E',
        nodeKey: 'E',
      },
      {
        id: 'love',
        title: 'Aşk ve Romantik Uyum',
        num: analysis.pairLove,
        sub: `D1:${compositeMatrix.D1 ?? '-'} + Denge:${compositeMatrix.channelBalance} → ${lInfo.name}`,
        desc: lInfo.love,
        color: '#F687B3',
        nodeKey: 'lovePoint',
      },
      {
        id: 'comm',
        title: 'İletişim Enerjisi',
        num: analysis.pairComm,
        sub: `${m1.B} + ${m2.B} → ${commInfo.name}`,
        desc: commInfo.desc,
        color: '#9F7AEA',
        nodeKey: 'B',
      },
      {
        id: 'money',
        title: 'Ortak Para Enerjisi',
        num: analysis.pairMoney,
        sub: `C1:${compositeMatrix.C1 ?? '-'} + Denge:${compositeMatrix.channelBalance} → ${moneyInfo.name}`,
        desc: moneyInfo.money,
        color: '#68D391',
        nodeKey: 'moneyPoint',
      },
      {
        id: 'karma',
        title: 'Karmik Bağ & Sınav',
        num: analysis.pairKarma,
        sub: `${m1.D} + ${m2.D}${tailText} → ${kInfo.name}`,
        desc: kInfo.chakra,
        color: '#FC8181',
        nodeKey: 'D',
      },
    ];
  }, [pairData]);

  return (
    <StarfieldBackground>
      <View style={styles.screenWrapper}>
        <View pointerEvents="none" style={styles.heartsLayer}>
          {BACKGROUND_HEARTS.map((heart, index) => (
            <Text
              key={`heart-${index}`}
              style={[
                styles.bgHeart,
                {
                  top: heart.top,
                  left: heart.left,
                  right: heart.right,
                  fontSize: heart.size,
                  opacity: heart.opacity,
                  color: heart.color,
                  transform: [{ rotate: heart.rotate }],
                },
              ]}
            >
              ♥
            </Text>
          ))}
        </View>

        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.headerTitle}>Uyum</Text>

          <TouchableOpacity
            style={styles.calcBtn}
            onPress={() => setModalVisible(true)}
          >
            <Text style={styles.calcBtnText}>Uyumu Hesapla</Text>
          </TouchableOpacity>

          {pairData && (
            <>
              <View
                style={[
                  styles.typeCard,
                  { borderColor: pairData.analysis.badgeColor },
                ]}
              >
                <View style={styles.typeTopRow}>
                  <Text
                    style={[
                      styles.typeLabel,
                      { color: pairData.analysis.badgeColor },
                    ]}
                  >
                    {pairData.analysis.type}
                  </Text>

                  <Text style={styles.scoreText}>
                    %{pairData.analysis.score}
                  </Text>
                </View>

                <Text style={styles.typeSummary}>
                  {pairData.analysis.summary}
                </Text>

                <View style={styles.numbersRow}>
                  <View style={styles.numChip}>
                    <Text style={styles.numChipTitle}>
                      {pairData.label1} ({pairData.dateLabel1})
                    </Text>
                    <Text style={styles.numChipVal}>
                      E:{pairData.m1.E} • Aşk:{pairData.m1.lovePoint} • D:
                      {pairData.m1.D}
                    </Text>
                  </View>

                  <View style={styles.numChip}>
                    <Text style={styles.numChipTitle}>
                      {pairData.label2} ({pairData.dateLabel2})
                    </Text>
                    <Text style={styles.numChipVal}>
                      E:{pairData.m2.E} • Aşk:{pairData.m2.lovePoint} • D:
                      {pairData.m2.D}
                    </Text>
                  </View>
                </View>
              </View>

              <View style={styles.chartBox}>
                <Text style={styles.chartTitle}>Birleşik Uyum Matrisi</Text>
                <Text style={styles.chartSubtitle}>
                  A–I koordinatları birleştirilerek türetilmiş ortak şema
                </Text>
                <MatrixChart
                  matrix={pairData.compositeMatrix}
                  onSelectArcana={openDetail}
                />
              </View>

              {cards.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={[styles.card, { borderLeftColor: item.color }]}
                  activeOpacity={0.82}
                  onPress={() =>
                    openDetail(
                      item.num,
                      `${item.title} (${item.sub})`,
                      item.nodeKey
                    )
                  }
                >
                  <Text style={[styles.cardLabel, { color: item.color }]}>
                    {item.title}
                  </Text>
                  <Text style={styles.cardMain}>
                    {item.num} • {safeArcanaInfo(item.num).name}
                  </Text>
                  <Text style={styles.cardSub}>{item.sub}</Text>
                  <Text style={styles.cardDesc}>{item.desc}</Text>
                </TouchableOpacity>
              ))}
            </>
          )}
        </ScrollView>
      </View>

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <ScrollView contentContainerStyle={styles.modalScroll}>
            <View style={styles.modalCard}>
              <Text style={styles.modalTitle}>İlişki Matrisi Hesapla</Text>

              <Text style={styles.inputLabel}>1. Kişi / Analiz Adı</Text>
              <TextInput
                style={styles.input}
                value={name1}
                onChangeText={setName1}
                placeholder="Örn. Deniz"
                placeholderTextColor={COLORS.textMuted}
              />

              <View style={styles.dmyRow}>
                <View style={styles.dmySmall}>
                  <Text style={styles.inputLabel}>Gün</Text>
                  <TextInput
                    style={styles.input}
                    value={day1}
                    onChangeText={setDay1}
                    placeholder="07"
                    maxLength={2}
                    keyboardType="number-pad"
                    placeholderTextColor={COLORS.textMuted}
                  />
                </View>

                <View style={styles.dmySmall}>
                  <Text style={styles.inputLabel}>Ay</Text>
                  <TextInput
                    style={styles.input}
                    value={month1}
                    onChangeText={setMonth1}
                    placeholder="01"
                    maxLength={2}
                    keyboardType="number-pad"
                    placeholderTextColor={COLORS.textMuted}
                  />
                </View>

                <View style={styles.dmyYear}>
                  <Text style={styles.inputLabel}>Yıl</Text>
                  <TextInput
                    style={styles.input}
                    value={year1}
                    onChangeText={setYear1}
                    placeholder="2006"
                    maxLength={4}
                    keyboardType="number-pad"
                    placeholderTextColor={COLORS.textMuted}
                  />
                </View>
              </View>

              <View style={styles.divider} />

              <Text style={styles.inputLabel}>2. Kişi / Analiz Adı</Text>
              <TextInput
                style={styles.input}
                value={name2}
                onChangeText={setName2}
                placeholder="Örn. Aras"
                placeholderTextColor={COLORS.textMuted}
              />

              <View style={styles.dmyRow}>
                <View style={styles.dmySmall}>
                  <Text style={styles.inputLabel}>Gün</Text>
                  <TextInput
                    style={styles.input}
                    value={day2}
                    onChangeText={setDay2}
                    placeholder="13"
                    maxLength={2}
                    keyboardType="number-pad"
                    placeholderTextColor={COLORS.textMuted}
                  />
                </View>

                <View style={styles.dmySmall}>
                  <Text style={styles.inputLabel}>Ay</Text>
                  <TextInput
                    style={styles.input}
                    value={month2}
                    onChangeText={setMonth2}
                    placeholder="07"
                    maxLength={2}
                    keyboardType="number-pad"
                    placeholderTextColor={COLORS.textMuted}
                  />
                </View>

                <View style={styles.dmyYear}>
                  <Text style={styles.inputLabel}>Yıl</Text>
                  <TextInput
                    style={styles.input}
                    value={year2}
                    onChangeText={setYear2}
                    placeholder="2004"
                    maxLength={4}
                    keyboardType="number-pad"
                    placeholderTextColor={COLORS.textMuted}
                  />
                </View>
              </View>

              <View style={styles.modalActions}>
                <TouchableOpacity
                  style={styles.cancelBtn}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={styles.cancelText}>İptal</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.confirmBtn}
                  onPress={handleCalculate}
                >
                  <Text style={styles.confirmText}>Matrisi Hesapla</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </View>
      </Modal>
    </StarfieldBackground>
  );
}

const styles = StyleSheet.create({
  screenWrapper: {
    flex: 1,
    position: 'relative',
  },
  heartsLayer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 0,
  },
  bgHeart: {
    position: 'absolute',
  },
  content: {
    padding: 16,
    paddingBottom: 36,
    zIndex: 1,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 14,
  },
  calcBtn: {
    backgroundColor: '#C5B3F5',
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 14,
  },
  calcBtnText: {
    color: '#160E29',
    fontWeight: 'bold',
    fontSize: 15,
  },
  typeCard: {
    backgroundColor: 'rgba(28, 20, 51, 0.92)',
    borderRadius: 16,
    padding: 15,
    borderWidth: 1.5,
    marginBottom: 14,
  },
  typeTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  typeLabel: {
    fontSize: 17,
    fontWeight: 'bold',
    flex: 1,
  },
  scoreText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  typeSummary: {
    color: COLORS.textMuted,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 6,
  },
  numbersRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  numChip: {
    flex: 1,
    backgroundColor: 'rgba(13, 7, 26, 0.65)',
    borderRadius: 10,
    padding: 9,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  numChipTitle: {
    color: COLORS.text,
    fontSize: 11.5,
    fontWeight: 'bold',
  },
  numChipVal: {
    color: COLORS.accent,
    fontSize: 11.5,
    marginTop: 3,
  },
  chartBox: {
    backgroundColor: 'rgba(28, 20, 51, 0.88)',
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 14,
    alignItems: 'center',
  },
  chartTitle: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  chartSubtitle: {
    color: COLORS.textMuted,
    fontSize: 11.5,
    marginBottom: 4,
  },
  card: {
    backgroundColor: 'rgba(28, 20, 51, 0.9)',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderLeftWidth: 4,
  },
  cardLabel: {
    fontSize: 12.5,
    fontWeight: '600',
  },
  cardMain: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 4,
  },
  cardSub: {
    color: COLORS.accent,
    fontSize: 12,
    marginTop: 2,
  },
  cardDesc: {
    color: COLORS.textMuted,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 6,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.72)',
    justifyContent: 'center',
    padding: 16,
  },
  modalScroll: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  modalCard: {
    backgroundColor: '#1C1433',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  modalTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  inputLabel: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginTop: 8,
    marginBottom: 4,
  },
  input: {
    backgroundColor: '#110B22',
    color: COLORS.text,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  dmyRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  dmySmall: {
    flex: 1,
  },
  dmyYear: {
    flex: 1.4,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 14,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 10,
    marginTop: 18,
  },
  cancelBtn: {
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  cancelText: {
    color: COLORS.textMuted,
    fontWeight: '600',
  },
  confirmBtn: {
    backgroundColor: '#C5B3F5',
    paddingVertical: 11,
    paddingHorizontal: 18,
    borderRadius: 10,
  },
  confirmText: {
    color: '#160E29',
    fontWeight: 'bold',
  },
});