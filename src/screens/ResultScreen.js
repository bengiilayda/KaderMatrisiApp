import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { COLORS } from '../theme/colors';
import StarfieldBackground from '../components/StarfieldBackground';
import MatrixChart from '../components/MatrixChart';
import ArcanaCard from '../components/ArcanaCard';
import {
  getArcanaInfo,
  getCombinationInterpretation,
} from '../data/arcanaData';
import {
  buildNodeExplanations,
  buildPersonalitySummary,
} from '../utils/matrixCalculator';

const STORAGE_KEY = '@kader_records';

const TABS = [
  { key: 'genel', label: 'Genel' },
  { key: 'harita', label: 'Harita' },
  { key: 'cakra', label: 'Çakra' },
  { key: 'yas', label: 'Yaş' },
  { key: 'oneriler', label: 'Öneri' },
  { key: 'detay', label: 'Kart' },
];

export default function ResultScreen({ route, navigation }) {
  const { matrix, title, birthDate, fromHistory } = route.params;
  const [saved, setSaved] = useState(Boolean(fromHistory));
  const [activeTab, setActiveTab] = useState('genel');

  const centerInfo = getArcanaInfo(matrix.E);
  const loveInfo = getArcanaInfo(matrix.lovePoint);
  const moneyInfo = getArcanaInfo(matrix.moneyPoint);
  const comboInfo = getCombinationInterpretation(matrix.karmicTail);
  const personalInfo = getArcanaInfo(matrix.personalPurpose);
  const socialInfo = getArcanaInfo(matrix.socialPurpose);
  const spiritualInfo = getArcanaInfo(matrix.spiritualPurpose);
  const fatherInfo = getArcanaInfo(matrix.fatherLineTotal);
  const motherInfo = getArcanaInfo(matrix.motherLineTotal);
  const nodeGroups = buildNodeExplanations(matrix);
  const summary = buildPersonalitySummary(matrix);

  const openDetail = (number, label, nodeKey = null) => {
    navigation.navigate('ArcanaDetail', { number, label, nodeKey });
  };

  const handleSave = async () => {
    try {
      const existing = await AsyncStorage.getItem(STORAGE_KEY);
      const list = existing ? JSON.parse(existing) : [];
      const newRecord = {
        id: Date.now().toString(),
        title,
        birthDate,
        note: '',
        matrix,
        createdAt: new Date().toLocaleDateString('tr-TR'),
      };
      list.unshift(newRecord);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(list));
      setSaved(true);
      Alert.alert('Kaydedildi ✨', 'Analiz "Kayıtlarım" listesine eklendi.');
    } catch (error) {
      Alert.alert('Hata', 'Kayıt sırasında bir sorun oluştu.');
    }
  };

  return (
    <StarfieldBackground>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.date}>Doğum Tarihi: {birthDate}</Text>

        {/* Tam Sekizgen İnteraktif Şema */}
        <MatrixChart matrix={matrix} onSelectArcana={openDetail} />

        {/* Kaydet Butonu */}
        {!saved ? (
          <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
            <Text style={styles.saveBtnText}>✦ Bu Analizi Kaydet</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.savedBadge}
            onPress={() => navigation.navigate('MainTabs', { screen: 'History' })}
          >
            <Text style={styles.savedText}>✓ Kayıtlı • Kayıtlarımı Gör</Text>
          </TouchableOpacity>
        )}

        {/* 6 Sekmeli Modül Çubuğu */}
        <View style={styles.tabBar}>
          {TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <TouchableOpacity
                key={tab.key}
                style={[styles.tabBtn, isActive && styles.tabBtnActive]}
                onPress={() => setActiveTab(tab.key)}
              >
                <Text style={[styles.tabText, isActive && styles.tabTextActive]}>
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* 1. SEKME: GENEL + BEN KİMİM ÖZETİ */}
        {activeTab === 'genel' && (
          <View>
            <View style={[styles.detailBox, { borderColor: COLORS.primary, borderWidth: 1.5 }]}>
              <Text style={[styles.boxHeader, { color: COLORS.primary }]}>
                ✨ Ben Nasıl Biriyim? (Kişilik Özeti)
              </Text>
              <Text style={styles.summaryHeadline}>{summary.headline}</Text>
              <Text style={styles.boxText}>
                {summary.core}{'\n\n'}
                {summary.strengths}{'\n\n'}
                {summary.loveAndMoney}{'\n\n'}
                {summary.growth}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.detailBox}
              activeOpacity={0.8}
              onPress={() => openDetail(matrix.E, 'Konfor Alanı • Merkez Arkana (E)', 'E')}
            >
              <Text style={styles.boxHeader}>
                🌟 Konfor Alanı / Merkez Arkana ({matrix.E} - {centerInfo.name}) ›
              </Text>
              <Text style={styles.boxText}>
                Ruhunun temel frekansı{' '}
                <Text style={styles.highlight}>{centerInfo.theme}</Text>.{' '}
                {centerInfo.desc}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.detailBox, { borderColor: '#FC8181' }]}
              activeOpacity={0.8}
              onPress={() => openDetail(matrix.D, 'Karmik Görev • Karmik Kuyruk (D)', 'D')}
            >
              <Text style={[styles.boxHeader, { color: '#FC8181' }]}>
                🔥 Karmik Kuyruk: {matrix.karmicTail.join(' - ')} ›
              </Text>
              <Text style={styles.comboTitle}>{comboInfo.title}</Text>
              <Text style={styles.boxText}>{comboInfo.summary}</Text>
              <View style={styles.pillRow}>
                {matrix.karmicTail.map((num, idx) => (
                  <TouchableOpacity
                    key={idx}
                    style={styles.pill}
                    hitSlop={{ top: 8, bottom: 8, left: 6, right: 6 }}
                    onPress={() => openDetail(num, `Karmik Kuyruk (${idx + 1}. Arkana)`)}
                  >
                    <Text style={styles.pillText}>
                      {num} • {getArcanaInfo(num).name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.detailBox, { borderColor: '#68D391' }]}
              activeOpacity={0.8}
              onPress={() => openDetail(matrix.moneyPoint, 'Para Kanalı ($)', 'moneyPoint')}
            >
              <Text style={[styles.boxHeader, { color: '#68D391' }]}>
                💰 Para Kanalı ({matrix.moneyPoint} - {moneyInfo.name}) ›
              </Text>
              <Text style={styles.boxText}>{moneyInfo.money}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.detailBox, { borderColor: '#F687B3' }]}
              activeOpacity={0.8}
              onPress={() => openDetail(matrix.lovePoint, 'Aşk Kanalı (♥)', 'lovePoint')}
            >
              <Text style={[styles.boxHeader, { color: '#F687B3' }]}>
                ♥ Aşk Kanalı ({matrix.lovePoint} - {loveInfo.name}) ›
              </Text>
              <Text style={styles.boxText}>{loveInfo.love}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.detailBox}
              activeOpacity={0.8}
              onPress={() => openDetail(matrix.fatherLineTotal, 'Erkek & Kadın Soy Hatları Özeti')}
            >
              <Text style={styles.boxHeader}>🌳 Soy Hatları (Erkek & Kadın Ata Mirası) ›</Text>
              <Text style={styles.boxText}>
                • Erkek (Baba) Soy Hattı: <Text style={styles.highlight}>{matrix.fatherLineTotal} ({fatherInfo.name})</Text> — {fatherInfo.theme}{'\n'}
                • Kadın (Anne) Soy Hattı: <Text style={styles.highlight}>{matrix.motherLineTotal} ({motherInfo.name})</Text> — {motherInfo.theme}
              </Text>
              <View style={styles.pillRow}>
                {[
                  { n: matrix.F, l: 'Baba Ruhsal (F)', k: 'F' },
                  { n: matrix.H, l: 'Baba Maddi (H)', k: 'H' },
                  { n: matrix.G, l: 'Anne Ruhsal (G)', k: 'G' },
                  { n: matrix.I, l: 'Anne Maddi (I)', k: 'I' },
                ].map((item) => (
                  <TouchableOpacity
                    key={item.l}
                    style={styles.pill}
                    hitSlop={{ top: 8, bottom: 8, left: 6, right: 6 }}
                    onPress={() => openDetail(item.n, item.l, item.k)}
                  >
                    <Text style={styles.pillText}>{item.l}: {item.n}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </TouchableOpacity>
          </View>
        )}

        {/* 2. SEKME: ENERJİ HARİTASI & BAĞLANTILAR */}
        {activeTab === 'harita' && (
          <View>
            {nodeGroups.map((group) => (
              <View key={group.group} style={{ marginBottom: 14 }}>
                <Text style={[styles.boxHeader, { color: group.color, marginBottom: 8 }]}>
                  {group.group}
                </Text>
                {group.items.map((item) => (
                  <TouchableOpacity
                    key={item.id}
                    style={[styles.detailBox, { borderLeftWidth: 3, borderLeftColor: group.color }]}
                    onPress={() => openDetail(item.num, item.title, item.id)}
                  >
                    <Text style={{ color: COLORS.text, fontSize: 13.5, fontWeight: 'bold', marginBottom: 4 }}>
                      {item.num} • {item.title} ›
                    </Text>
                    <Text style={styles.boxText}>{item.meaning}</Text>
                    <Text style={{ color: COLORS.primary, fontSize: 12, marginTop: 6, lineHeight: 17 }}>
                      ↳ Bağlantı: {item.connection}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            ))}
          </View>
        )}

        {/* 3. SEKME: ÇAKRALAR (DURUM ROZETİ + ZAYIFLIK BELİRTİSİ & ÖNERİ) */}
        {activeTab === 'cakra' && (() => {
          const priorityChakras = matrix.chakras.filter((c) => c.status?.level === 'dikkat');
          return (
            <View>
              <Text style={styles.sectionNote}>
                Spiritüel yorumlama amaçlıdır; sağlık değerlendirmesi yerine geçmez.
              </Text>

              <View style={[styles.detailBox, { borderColor: priorityChakras.length ? '#FC8181' : '#68D391' }]}>
                <Text style={[styles.boxHeader, { color: priorityChakras.length ? '#FC8181' : '#68D391' }]}>
                  {priorityChakras.length
                    ? `⚠ Öncelikli Dikkat İsteyen Çakralar (${priorityChakras.length})`
                    : '✦ Çakra Dengen Genel Olarak Uyumlu'}
                </Text>
                <Text style={styles.boxText}>
                  {priorityChakras.length
                    ? `Matrisindeki sayılara göre en hassas ve güçlendirmeye açık merkezlerin: ${priorityChakras.map((c) => c.name.split(' ')[0]).join(', ')}. Önce bu kartlardaki "Güçlendirmek İçin" adımlarına odaklanabilirsin.`
                    : 'Belirgin bir yoğun tıkanıklık göstergesi yok; "Dengeli" kartlardaki rutinlerle enerjini koruyabilirsin.'}
                </Text>
              </View>

              {matrix.chakras.map((ch) => (
                <View key={ch.name} style={styles.chakraCard}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 }}>
                    <Text style={[styles.chakraName, { flex: 1 }]}>{ch.name}</Text>
                    {ch.status && (
                      <View style={{
                        paddingHorizontal: 8,
                        paddingVertical: 3,
                        borderRadius: 8,
                        borderWidth: 1,
                        borderColor: ch.status.color,
                        backgroundColor: 'rgba(13, 7, 26, 0.7)',
                      }}>
                        <Text style={{ color: ch.status.color, fontSize: 10.5, fontWeight: 'bold' }}>
                          {ch.status.badge}
                        </Text>
                      </View>
                    )}
                  </View>

                  <Text style={styles.chakraTopic}>{ch.topic}</Text>
                  <Text style={styles.chakraDetail}>{ch.detail}</Text>
                  {ch.status && (
                    <Text style={{ color: ch.status.color, fontSize: 11.5, marginBottom: 8, lineHeight: 16 }}>
                      {ch.status.reason}
                    </Text>
                  )}

                  <View style={styles.chakraRow}>
                    <TouchableOpacity
                      style={styles.chakraCell}
                      onPress={() => openDetail(ch.physics, `${ch.name} • Fiziksel (Somut Eylem)`)}
                    >
                      <Text style={styles.cellLabel}>Fiziksel</Text>
                      <Text style={styles.cellVal}>{ch.physics}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.chakraCell}
                      onPress={() => openDetail(ch.energy, `${ch.name} • Enerji (İçsel Potansiyel)`)}
                    >
                      <Text style={styles.cellLabel}>Enerji</Text>
                      <Text style={styles.cellVal}>{ch.energy}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.chakraCell}
                      onPress={() => openDetail(ch.emotion, `${ch.name} • Duygusal (Tepki & Denge)`)}
                    >
                      <Text style={styles.cellLabel}>Duygusal</Text>
                      <Text style={styles.cellVal}>{ch.emotion}</Text>
                    </TouchableOpacity>
                  </View>

                  <View style={styles.remedyBox}>
                    <Text style={styles.remedyLabel}>⚠ Dengesi Bozulursa:</Text>
                    <Text style={styles.remedyText}>{ch.weakSign}</Text>
                    <Text style={[styles.remedyLabel, { color: '#68D391', marginTop: 6 }]}>
                      ✦ Güçlendirmek İçin:
                    </Text>
                    <Text style={styles.remedyText}>{ch.remedy}</Text>
                  </View>
                </View>
              ))}
            </View>
          );
        })()}

        {/* 4. SEKME: YAŞ DÖNGÜLERİ */}
        {activeTab === 'yas' && (
          <View>
            {matrix.ageCycles.map((cycle) => {
              const info = getArcanaInfo(cycle.arcana);
              return (
                <TouchableOpacity
                  key={cycle.range}
                  style={styles.cycleCard}
                  onPress={() => openDetail(cycle.arcana, `${cycle.range} Dönemi`)}
                >
                  <View style={styles.cycleBadge}>
                    <Text style={styles.cycleBadgeText}>{cycle.arcana}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.cycleRange}>{cycle.range}</Text>
                    <Text style={styles.cycleName}>{info.name} • {info.theme}</Text>
                    <Text style={styles.cycleTheme}>{cycle.theme}</Text>
                    {cycle.sub ? (
                      <Text style={styles.subNums}>
                        Ara Yıllar: {cycle.sub.map((s) => s.val).join(' • ')}
                      </Text>
                    ) : null}
                  </View>
                  <Text style={styles.arrow}>›</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        {/* 5. SEKME: ÖNERİLER */}
        {activeTab === 'oneriler' && (
          <View>
            <TouchableOpacity
              style={[styles.detailBox, { borderColor: COLORS.accent }]}
              onPress={() => openDetail(matrix.personalPurpose, 'Kişisel Amaç (20-40 Yaş)')}
            >
              <Text style={styles.boxHeader}>
                🧭 Kişisel Amaç ({matrix.personalPurpose} - {personalInfo.name}) ›
              </Text>
              <Text style={styles.boxText}>
                Gökyüzü ({matrix.sky}) ve Yeryüzü ({matrix.earth}) birleşimi: {personalInfo.balance}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.detailBox, { borderColor: '#63B3ED' }]}
              onPress={() => openDetail(matrix.socialPurpose, 'Toplumsal Amaç (40-60 Yaş)')}
            >
              <Text style={[styles.boxHeader, { color: '#63B3ED' }]}>
                🌍 Toplumsal Amaç ({matrix.socialPurpose} - {socialInfo.name}) ›
              </Text>
              <Text style={styles.boxText}>
                Erkek ({matrix.fatherLineTotal}) ve Kadın ({matrix.motherLineTotal}) soy hatlarının ortak dersi: {socialInfo.desc}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.detailBox, { borderColor: '#9F7AEA' }]}
              onPress={() => openDetail(matrix.spiritualPurpose, 'Ruhsal Amaç (60+ Yaş)')}
            >
              <Text style={[styles.boxHeader, { color: '#9F7AEA' }]}>
                ✨ Ruhsal Amaç ({matrix.spiritualPurpose} - {spiritualInfo.name}) ›
              </Text>
              <Text style={styles.boxText}>
                Hayatın ileri dönemlerinde ulaşacağın frekans: {spiritualInfo.chakra}
              </Text>
            </TouchableOpacity>

            <View style={[styles.detailBox, { borderColor: '#68D391' }]}>
              <Text style={[styles.boxHeader, { color: '#68D391' }]}>
                ✅ Bu Hayatta Yapman Gereken 4 Somut Adım
              </Text>
              <Text style={styles.boxText}>
                1. <Text style={styles.highlight}>Konfor Alanı ({matrix.E}):</Text> {centerInfo.balance}{'\n\n'}
                2. <Text style={styles.highlight}>Aşk Kanalı ({matrix.lovePoint}):</Text> {loveInfo.balance}{'\n\n'}
                3. <Text style={styles.highlight}>Para Kanalı ({matrix.moneyPoint}):</Text> {moneyInfo.money}{'\n\n'}
                4. <Text style={styles.highlight}>Karmik Görev ({matrix.D}):</Text> {getArcanaInfo(matrix.D).chakra}
              </Text>
            </View>
          </View>
        )}

        {/* 6. SEKME: KARTLAR */}
        {activeTab === 'detay' && (
          <View>
            <TouchableOpacity onPress={() => openDetail(matrix.E, 'Konfor Alanı • Merkez Arkana (E)', 'E')}>
              <ArcanaCard title="Konfor Alanı • Merkez Arkana (E)" number={matrix.E} accentColor={COLORS.accent} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => openDetail(matrix.A, 'Kişisel Portre • Doğum Günü (A)', 'A')}>
              <ArcanaCard title="Kişisel Portre • Doğum Günü (A)" number={matrix.A} accentColor={COLORS.primary} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => openDetail(matrix.B, 'Ruhsal Potansiyel • Doğum Ayı (B)', 'B')}>
              <ArcanaCard title="Ruhsal Potansiyel • Doğum Ayı (B)" number={matrix.B} accentColor="#9F7AEA" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => openDetail(matrix.C, 'Maddi Karma • Doğum Yılı (C)', 'C')}>
              <ArcanaCard title="Maddi Karma • Doğum Yılı (C)" number={matrix.C} accentColor="#63B3ED" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => openDetail(matrix.D, 'Karmik Görev • Alt Köşe (D)', 'D')}>
              <ArcanaCard title="Karmik Görev • Alt Köşe (D)" number={matrix.D} accentColor={COLORS.danger} />
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </StarfieldBackground>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingBottom: 40 },
  title: { fontSize: 22, fontWeight: 'bold', color: COLORS.text, textAlign: 'center' },
  date: { fontSize: 13, color: COLORS.textMuted, textAlign: 'center', marginTop: 4 },
  saveBtn: {
    backgroundColor: COLORS.primary, padding: 14, borderRadius: 12,
    alignItems: 'center', marginBottom: 14,
  },
  saveBtnText: { color: COLORS.background, fontWeight: 'bold', fontSize: 15 },
  savedBadge: {
    backgroundColor: 'rgba(28, 20, 51, 0.85)', padding: 12, borderRadius: 12,
    alignItems: 'center', borderWidth: 1, borderColor: COLORS.success, marginBottom: 14,
  },
  savedText: { color: COLORS.success, fontWeight: '600', fontSize: 14 },
  tabBar: {
    flexDirection: 'row', backgroundColor: 'rgba(28, 20, 51, 0.9)',
    borderRadius: 12, padding: 3, marginBottom: 16,
    borderWidth: 1, borderColor: COLORS.border,
  },
  tabBtn: { flex: 1, paddingVertical: 8, borderRadius: 8, alignItems: 'center' },
  tabBtnActive: { backgroundColor: COLORS.primary },
  tabText: { color: COLORS.textMuted, fontSize: 10.5, fontWeight: '600' },
  tabTextActive: { color: COLORS.background, fontWeight: 'bold' },
  detailBox: {
    backgroundColor: 'rgba(28, 20, 51, 0.88)', borderRadius: 14, padding: 14,
    marginBottom: 12, borderWidth: 1, borderColor: COLORS.border,
  },
  boxHeader: { color: COLORS.accent, fontSize: 14.5, fontWeight: 'bold', marginBottom: 6 },
  summaryHeadline: { color: COLORS.text, fontSize: 13.5, fontWeight: 'bold', marginBottom: 8 },
  comboTitle: { color: COLORS.text, fontSize: 13.5, fontWeight: '600', marginBottom: 4 },
  boxText: { color: COLORS.textMuted, fontSize: 13, lineHeight: 20 },
  highlight: { color: COLORS.text, fontWeight: '600' },
  pillRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 },
  pill: {
    backgroundColor: COLORS.surfaceLight, paddingVertical: 6, paddingHorizontal: 10,
    borderRadius: 8, borderWidth: 1, borderColor: COLORS.border,
  },
  pillText: { color: COLORS.primary, fontSize: 12, fontWeight: '600' },
  sectionNote: {
    color: COLORS.textMuted, fontSize: 11.5, fontStyle: 'italic',
    textAlign: 'center', marginBottom: 10,
  },
  chakraCard: {
    backgroundColor: 'rgba(28, 20, 51, 0.88)', borderRadius: 14, padding: 14,
    marginBottom: 10, borderWidth: 1, borderColor: COLORS.border,
  },
  chakraName: { color: COLORS.text, fontSize: 15, fontWeight: 'bold' },
  chakraTopic: { color: COLORS.primary, fontSize: 12, marginBottom: 4 },
  chakraDetail: { color: COLORS.textMuted, fontSize: 12, marginBottom: 10, lineHeight: 17 },
  chakraRow: { flexDirection: 'row', gap: 8 },
  chakraCell: {
    flex: 1, backgroundColor: COLORS.surfaceLight, borderRadius: 10,
    paddingVertical: 8, alignItems: 'center', borderWidth: 1, borderColor: COLORS.border,
  },
  cellLabel: { color: COLORS.textMuted, fontSize: 11 },
  cellVal: { color: COLORS.accent, fontSize: 16, fontWeight: 'bold', marginTop: 2 },
  remedyBox: {
    marginTop: 10,
    backgroundColor: 'rgba(13, 7, 26, 0.55)',
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  remedyLabel: {
    color: '#F6AD55',
    fontSize: 11.5,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  remedyText: {
    color: COLORS.textMuted,
    fontSize: 12,
    lineHeight: 17,
  },
  cycleCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(28, 20, 51, 0.88)',
    borderRadius: 14, padding: 14, marginBottom: 10,
    borderWidth: 1, borderColor: COLORS.border,
  },
  cycleBadge: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.primary,
    alignItems: 'center', justifyContent: 'center', marginRight: 12,
  },
  cycleBadgeText: { color: COLORS.background, fontWeight: 'bold', fontSize: 16 },
  cycleRange: { color: COLORS.accent, fontSize: 12, fontWeight: 'bold' },
  cycleName: { color: COLORS.text, fontSize: 14.5, fontWeight: 'bold', marginTop: 2 },
  cycleTheme: { color: COLORS.textMuted, fontSize: 12, marginTop: 2 },
  subNums: { color: COLORS.primary, fontSize: 11, marginTop: 5 },
  arrow: { color: COLORS.primary, fontSize: 22, paddingLeft: 6 },
});