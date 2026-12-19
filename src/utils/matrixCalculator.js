import { getArcanaInfo } from '../data/arcanaData';

/**
 * 22 Arkana indirgeme kuralı:
 * Sayı 22'den büyükse basamakları toplanır. Örnek: 26 -> 2 + 6 = 8
 */
export function reduceTo22(num) {
  const numeric = Number(num);
  if (!Number.isFinite(numeric)) return 22;

  let result = Math.abs(Math.round(numeric));

  while (result > 22) {
    result = String(result)
      .split('')
      .reduce((acc, digit) => acc + Number(digit), 0);
  }

  return result === 0 ? 22 : result;
}

/**
 * İki yaş köşesi arasındaki 7 ara yaş noktasını hesaplar.
 */
function calculateAgeSegment(startVal, endVal) {
  const mid = reduceTo22(startVal + endVal); // 5. yıl
  const q1 = reduceTo22(startVal + mid); // 2.5. yıl
  const q3 = reduceTo22(mid + endVal); // 7.5. yıl

  return [
    { offset: 1.25, val: reduceTo22(startVal + q1) },
    { offset: 2.5, val: q1 },
    { offset: 3.75, val: reduceTo22(q1 + mid) },
    { offset: 5, val: mid },
    { offset: 6.25, val: reduceTo22(mid + q3) },
    { offset: 7.5, val: q3 },
    { offset: 8.75, val: reduceTo22(q3 + endVal) },
  ];
}

/**
 * Çakradaki 3 Arkana sayısına bakarak çakranın genel eğilimini belirler.
 */
function analyzeChakraStatus(physics, energy, emotion) {
  const nums = [physics, energy, emotion];
  const challenging = [12, 13, 15, 16, 18];
  const strong = [1, 3, 7, 10, 17, 19, 21];

  const challengeCount = nums.filter((n) => challenging.includes(n)).length;
  const strongCount = nums.filter((n) => strong.includes(n)).length;

  if (challengeCount >= 2 || (challengeCount >= 1 && strongCount === 0)) {
    return {
      level: 'dikkat',
      badge: '⚠ Hassas / Öncelikli',
      color: '#FC8181',
      reason:
        'Bu merkezde yoğun dönüşüm/sınav arkanaları baskın; stres anında ilk burada tıkanıklık hissedebilirsin.',
    };
  }

  if (strongCount >= 2) {
    return {
      level: 'guclu',
      badge: '✦ Güçlü / Aktif',
      color: '#68D391',
      reason:
        'Bu merkezdeki enerjiler doğal olarak akışta; doğru kullanıldığında sana ciddi güç verir.',
    };
  }

  return {
    level: 'dengeli',
    badge: '● Dengeli / Gelişime Açık',
    color: '#F6E05E',
    reason:
      'Bu merkezde hem destekleyici hem de öğretici enerjiler bir arada; bilinçli farkındalıkla kolayca dengelenir.',
  };
}

/**
 * Girilen doğum tarihinden (day, month, year) klasik Kader Matrisi verilerini hesaplar.
 */
export function calculateDestinyMatrix(day, month, year, referenceDate = new Date()) {
  // 1. Ana Kişisel Kare
  const A = reduceTo22(day); // Doğum Günü (0/80 Yaş)
  const B = reduceTo22(month); // Doğum Ayı (20 Yaş)

  const yearSum = String(Math.abs(Math.round(Number(year) || 0)))
    .split('')
    .reduce((acc, digit) => acc + Number(digit), 0);

  const C = reduceTo22(yearSum); // Doğum Yılı (40 Yaş)
  const D = reduceTo22(A + B + C); // Karmik Görev (60 Yaş)
  const E = reduceTo22(A + B + C + D); // Konfor Alanı / Merkez Arkana

  // 2. Soy Hatları Dış Köşeleri (Ata Kareleri)
  const F = reduceTo22(A + B); // Baba Ruhsal (10 Yaş)
  const G = reduceTo22(B + C); // Anne Ruhsal (30 Yaş)
  const H = reduceTo22(C + D); // Baba Maddi (50 Yaş)
  const I = reduceTo22(D + A); // Anne Maddi (70 Yaş)

  // Soy Hattı Merkezi
  const ancestralCenter = reduceTo22(F + G + H + I);

  // Soy Hattı İç Noktaları
  const F1 = reduceTo22(F + ancestralCenter);
  const F2 = reduceTo22(F + F1);

  const G1 = reduceTo22(G + ancestralCenter);
  const G2 = reduceTo22(G + G1);

  const H1 = reduceTo22(H + ancestralCenter);
  const H2 = reduceTo22(H + H1);

  const I1 = reduceTo22(I + ancestralCenter);
  const I2 = reduceTo22(I + I1);

  // 3. Ana Eksen İç Noktaları
  const A1 = reduceTo22(A + E);
  const A2 = reduceTo22(A + A1);

  const B1 = reduceTo22(B + E);
  const B2 = reduceTo22(B + B1);

  const C1 = reduceTo22(C + E);
  const C2 = reduceTo22(C + C1);

  const D1 = reduceTo22(D + E);
  const D2 = reduceTo22(D + D1);

  // Merkez Çevresi Yeşil / İç Noktalar
  const centerLeft = reduceTo22(A1 + E);
  const centerTop = reduceTo22(B1 + E);
  const centerRightInner = ancestralCenter;
  const centerRight = reduceTo22(E + centerRightInner);

  // 4. Aşk (İlişki) ve Para Kanalı
  const channelBalance = reduceTo22(D1 + C1);
  const lovePoint = reduceTo22(D1 + channelBalance);
  const moneyPoint = reduceTo22(C1 + channelBalance);

  // 5. Karmik Kuyruk (Alt dikey üçlü)
  const karmicTail = [D, D2, D1];

  // 6. Yaşam Amaçları
  const sky = reduceTo22(B + D);
  const earth = reduceTo22(A + C);
  const personalPurpose = reduceTo22(sky + earth);

  const fatherLineTotal = reduceTo22(F + H);
  const motherLineTotal = reduceTo22(G + I);

  const socialPurpose = reduceTo22(fatherLineTotal + motherLineTotal);
  const spiritualPurpose = reduceTo22(personalPurpose + socialPurpose);

  // 7. 7 Çakra Tablosu
  const chakras = [
    {
      name: 'Sahasrara (Taç Çakra)',
      topic: 'Maneviyat, Bilinç & Hayat Amacı',
      physics: A,
      energy: B,
      emotion: reduceTo22(A + B),
      status: analyzeChakraStatus(A, B, reduceTo22(A + B)),
      detail: 'Hayata bakış açını, inanç sistemini ve bilgiyi kavrama biçimini gösterir.',
      weakSign: 'Yönsüzlük, aşırı zihin yorgunluğu ve "ne yaptığımı bilmiyorum" hissi.',
      remedy: 'Sessiz yürüyüşler, dijital detoks, meditasyon ve günlük niyet yazma pratikleriyle zihnini sadeleştir.',
    },
    {
      name: 'Ajna (Üçüncü Göz)',
      topic: 'Sezgi, Hayal Gücü & İçgörü',
      physics: A2,
      energy: B2,
      emotion: reduceTo22(A2 + B2),
      status: analyzeChakraStatus(A2, B2, reduceTo22(A2 + B2)),
      detail: 'Bilinçaltı gücün, sezgilerin ve zihinsel farkındalık düzeyin bu merkezden okunur.',
      weakSign: 'Kararsızlık, aşırı kuruntu, odaklanma güçlüğü veya sezgilerine güvenememe.',
      remedy: 'Uyku düzenini koru, mavi ışığı azalt, rüya/düşünce günlüğü tut ve görselleştirme egzersizleri yap.',
    },
    {
      name: 'Vishuddha (Boğaz Çakra)',
      topic: 'İfade, İletişim & Kendini Anlatma',
      physics: A1,
      energy: B1,
      emotion: reduceTo22(A1 + B1),
      status: analyzeChakraStatus(A1, B1, reduceTo22(A1 + B1)),
      detail: 'Duygu ve düşüncelerini dış dünyaya nasıl aktardığını ve iletişim tarzını temsil eder.',
      weakSign: 'İçine atma, "hayır" diyememe, anlaşılmadığını hissetme ve ifade tıkanıklığı.',
      remedy: 'Sesli okuma veya şarkı söyleme, duygularını sansürsüz yazıya dökme ve sınırlarını net, sakin cümlelerle ifade etme alıştırması yap.',
    },
    {
      name: 'Anahata (Kalp Çakra)',
      topic: 'Sevgi, Empati & Bağ Kurma',
      physics: centerLeft,
      energy: centerTop,
      emotion: reduceTo22(centerLeft + centerTop),
      status: analyzeChakraStatus(centerLeft, centerTop, reduceTo22(centerLeft + centerTop)),
      detail: 'Sevgiyi nasıl alıp verdiğini, şefkat dengeni ve kalp açıklığını yansıtır.',
      weakSign: 'Alınganlık, kıskançlık, geçmiş kırgınlıklara tutunma ve insanlara duvar örme.',
      remedy: 'Şükran günlüğü tut, göğüs kafesini açan esneme hareketleri ve derin nefes çalışmaları yap; küçük de olsa affetme pratiği dene.',
    },
    {
      name: 'Manipura (Solar Pleksus)',
      topic: 'İrade, Özgüven & Kişisel Güç',
      physics: E,
      energy: E,
      emotion: reduceTo22(E + E),
      status: analyzeChakraStatus(E, E, reduceTo22(E + E)),
      detail: 'Merkez enerjin, kontrol ihtiyacın, liderlik gücün ve özgüvenin burada yoğunlaşır.',
      weakSign: 'Özgüven düşüklüğü, erteleme alışkanlığı, aşırı onay bekleme veya ani öfke/kontrolcülük.',
      remedy: 'Küçük ve net günlük hedefler koyup tamamla, düzenli yürüyüş/sporla beden enerjini yükselt, gün ışığından faydalan ve "yapabilirim" odaklı somut adımlar at.',
    },
    {
      name: 'Svadhisthana (Sakral Çakra)',
      topic: 'Tutku, Yaratıcılık & İlişkiler',
      physics: C1,
      energy: D1,
      emotion: reduceTo22(C1 + D1),
      status: analyzeChakraStatus(C1, D1, reduceTo22(C1 + D1)),
      detail: 'Zevk, romantik çekim, yaratıcı üretim ve ikili ilişkilerdeki tutku enerjisidir.',
      weakSign: 'Hissizleşme, yaratıcılık blokajı, suçluluk duygusu ve ilişkilerde mesafe.',
      remedy: 'Müzik, dans, resim gibi üretken hobilere vakit ayır, bol su iç ve kendini suçlamadan keyif aldığın küçük rutinler oluştur.',
    },
    {
      name: 'Muladhara (Kök Çakra)',
      topic: 'Güven, Aidiyet & Maddi Dünya',
      physics: C,
      energy: D,
      emotion: reduceTo22(C + D),
      status: analyzeChakraStatus(C, D, reduceTo22(C + D)),
      detail: 'Maddi güven, fiziksel dayanıklılık ve kendini hayatta güvende hissetme biçimindir.',
      weakSign: 'Sürekli gelecek kaygısı, dağınıklık, maddi güvensizlik ve köklenme zorluğu.',
      remedy: 'Yaşam alanını düzenle, bütçe/plan çıkar, doğada çıplak ayakla yürü (topraklanma) ve düzenli beslenme ile uyku rutini kur.',
    },
  ];

  // 8. 0–80 Yaş Döngüleri
  const ageCycles = [
    { range: '0 – 10 Yaş', arcana: A, theme: 'Çocukluk, kökler ve temel güven.', sub: calculateAgeSegment(A, F) },
    { range: '10 – 20 Yaş', arcana: F, theme: 'Kimlik arayışı ve erkek soy hattı.', sub: calculateAgeSegment(F, B) },
    { range: '20 – 30 Yaş', arcana: B, theme: 'Yetenekler, ruhsal gelişim ve yön.', sub: calculateAgeSegment(B, G) },
    { range: '30 – 40 Yaş', arcana: G, theme: 'Kariyer inşası ve kadın soy hattı.', sub: calculateAgeSegment(G, C) },
    { range: '40 – 50 Yaş', arcana: C, theme: 'Maddi güç ve olgunluk dönemi.', sub: calculateAgeSegment(C, H) },
    { range: '50 – 60 Yaş', arcana: H, theme: 'Deneyim aktarımı ve denge.', sub: calculateAgeSegment(H, D) },
    { range: '60 – 70 Yaş', arcana: D, theme: 'Karmik dönüşüm ve bilgelik.', sub: calculateAgeSegment(D, I) },
    { range: '70 – 80 Yaş', arcana: I, theme: 'İçsel huzur ve bütünleşme.', sub: calculateAgeSegment(I, A) },
  ];

  const dateObj = referenceDate instanceof Date && !Number.isNaN(referenceDate.getTime())
    ? referenceDate
    : new Date();
  const dailyNumber = reduceTo22(dateObj.getDate() + (dateObj.getMonth() + 1) + E);

  return {
    A, B, C, D, E,
    F, G, H, I,
    ancestralCenter,
    F1, F2, G1, G2, H1, H2, I1, I2,
    A1, A2, B1, B2, C1, C2, D1, D2,
    centerLeft, centerTop, centerRightInner, centerRight,
    channelBalance, lovePoint, moneyPoint,
    karmicTail,
    sky, earth, personalPurpose,
    fatherLineTotal, motherLineTotal, socialPurpose, spiritualPurpose,
    chakras, ageCycles, dailyNumber,
  };
}

/**
 * Gerçek Kader Matrisi terminolojisiyle "Ben Kimim? / Ben Nasıl Biriyim?" özetini üretir.
 */
export function buildPersonalitySummary(m) {
  const aInfo = getArcanaInfo(m.A);
  const bInfo = getArcanaInfo(m.B);
  const cInfo = getArcanaInfo(m.C);
  const eInfo = getArcanaInfo(m.E);
  const loveInfo = getArcanaInfo(m.lovePoint);
  const moneyInfo = getArcanaInfo(m.moneyPoint);
  const dInfo = getArcanaInfo(m.D);

  return {
    headline: `${m.E} (${eInfo.name}) Merkezli • ${m.A} (${aInfo.name}) Portreli Karakter`,
    core: `Konfor Alanın ${m.E} (${eInfo.name}) enerjisinde çalıştığı için özünde ${eInfo.theme.toLowerCase()} arayışı olan birisin. ${eInfo.desc} Dış dünyaya yansıyan Kişisel Portren ${m.A} (${aInfo.name}) olduğu için insanlar seni ilk etapta "${aInfo.theme}" enerjisiyle tanır.`,
    strengths: `Ruhsal Potansiyelin ${m.B} (${bInfo.name}) sana doğal olarak ${bInfo.light.toLowerCase()} yeteneğini verir. Bu gücü Maddi Karma (${m.C} - ${cInfo.name}) hattındaki kararlılıkla birleştirdiğinde hedeflerine hızla ulaşabilirsin.`,
    loveAndMoney: `Aşk Kanalında ${m.lovePoint} (${loveInfo.name}) enerjisi aktif olduğundan ilişkilerde ${loveInfo.love.toLowerCase()} Para Kanalında ise ${m.moneyPoint} (${moneyInfo.name}) çalıştığı için kazancın özellikle ${moneyInfo.money.toLowerCase()}.`,
    growth: `Karmik Kuyruğun (${m.karmicTail.join(' - ')}) ve Karmik Görevin ${m.D} (${dInfo.name}) seni özellikle şu konuda büyümeye çağırır: ${eInfo.balance} Gölge yönde ${eInfo.shadow.toLowerCase()} eğilimini fark edip dengelediğinde matrisin en yüksek potansiyeliyle çalışır.`,
  };
}

/**
 * Gerçek Kader Matrisi terimleriyle TÜM enerji bölgelerini ve aralarındaki bağlantıları üretir.
 */
export function buildNodeExplanations(m) {
  const n = (val) => getArcanaInfo(val).name;
  const t = (val) => getArcanaInfo(val).theme;

  return [
    {
      group: '1. Kişisel Kare (Ana Enerji Bölgeleri)',
      color: '#B794F6',
      items: [
        { id: 'A', num: m.A, title: 'Kişisel Portre • Doğum Günü (A)', meaning: `${n(m.A)} — Dış dünyaya verdiğin ilk izlenim, kimlik enerjin ve temel karakter yapın.`, connection: `Konfor Alanına (${m.E}) ilerlerken ${m.A2} → ${m.A1} → ${m.centerLeft} hattından geçer.` },
        { id: 'B', num: m.B, title: 'Ruhsal Potansiyel & İlham • Doğum Ayı (B)', meaning: `${n(m.B)} — Gökyüzü hattındaki yaratıcılık, sezgi ve doğuştan gelen yetenek kaynağın.`, connection: `Merkez Arkanaya (${m.E}) ${m.B2} → ${m.B1} → ${m.centerTop} ekseni üzerinden bağlanır.` },
        { id: 'C', num: m.C, title: 'Maddi Karma • Doğum Yılı (C)', meaning: `${n(m.C)} — Fiziksel dünyadaki hareket tarzın, kariyer yönün ve maddi sınav alanın.`, connection: `${m.C2} ve ${m.C1} üzerinden Para Kanalına (${m.moneyPoint}) doğrudan bağlanır.` },
        { id: 'D', num: m.D, title: 'Karmik Görev • Alt Köşe (D)', meaning: `${n(m.D)} — Yaşamındaki büyük dönüşüm, olgunlaşma ve karmik sorumluluk kapın.`, connection: `Karmik Kuyruğun (${m.karmicTail.join(' - ')}) başlangıç enerjisidir; Aşk Kanalını (${m.lovePoint}) etkiler.` },
        { id: 'E', num: m.E, title: 'Konfor Alanı • Merkez Arkana (E)', meaning: `${n(m.E)} — Matrisin kalbi. Kendini en doğal ve dengede hissettiğin frekans: ${t(m.E)}.`, connection: 'Kişisel kare, soy hatları ve tüm iç kanallar bu merkez enerjide birleşir.' },
      ],
    },
    {
      group: '2. Soy Hatları (Erkek & Kadın Ata Mirası)',
      color: '#CBD5E0',
      items: [
        { id: 'F', num: m.F, title: 'Erkek (Baba) Soy Hattı • Ruhsal (F)', meaning: `${n(m.F)} — Baba tarafından aktarılan ilk miras, otorite algısı ve vizyon.`, connection: `Kişisel Portre (${m.A}) + İlham (${m.B}); iç hat: ${m.F} → ${m.F2} → ${m.F1}.` },
        { id: 'G', num: m.G, title: 'Kadın (Anne) Soy Hattı • Ruhsal (G)', meaning: `${n(m.G)} — Anne tarafından gelen duygusal yaklaşım ve sorumluluk mirası.`, connection: `İlham (${m.B}) + Maddi Karma (${m.C}); iç hat: ${m.G} → ${m.G2} → ${m.G1}.` },
        { id: 'H', num: m.H, title: 'Erkek (Baba) Soy Hattı • Maddi (H)', meaning: `${n(m.H)} — Baba soyundan gelen güç, düzen ve maddi miras dersi.`, connection: `İç hat: ${m.H} → ${m.H2} → ${m.H1}; Baba Soy Toplamı: ${m.fatherLineTotal}.` },
        { id: 'I', num: m.I, title: 'Kadın (Anne) Soy Hattı • Maddi (I)', meaning: `${n(m.I)} — Anne soyunun sezgi, kökler ve içsel şifa mirası.`, connection: `İç hat: ${m.I} → ${m.I2} → ${m.I1}; Anne Soy Toplamı: ${m.motherLineTotal}.` },
      ],
    },
    {
      group: '3. İç Eksenler & Karmik Kuyruk',
      color: '#63B3ED',
      items: [
        { id: 'A2', num: m.A2, title: 'Kişisel Portre İç Enerjisi (A2)', meaning: `${n(m.A2)} — Karakterinin iç dünyadaki yansıması (${t(m.A2)}).`, connection: `Doğum Günü (${m.A}) ile ${m.A1} arasındaki ilk geçiş enerjisidir.` },
        { id: 'A1', num: m.A1, title: 'İç Dönüşüm Noktası (A1)', meaning: `${n(m.A1)} — Değişime uyum ve içsel esneklik kapasiten (${t(m.A1)}).`, connection: `${m.A2} enerjisini Kalp Çakrası girişine (${m.centerLeft}) taşır.` },
        { id: 'CL', num: m.centerLeft, title: 'Anahata (Kalp Çakrası) Girişi', meaning: `${n(m.centerLeft)} — Sevgiyi ve dünyayı algılama filtren.`, connection: `Sol eksendeki tüm deneyimi Merkez Arkanaya (${m.E}) bağlar.` },
        { id: 'B2', num: m.B2, title: 'İlham İç Enerjisi (B2)', meaning: `${n(m.B2)} — Şans, fırsatlar ve ruhsal akış alanın.`, connection: `Doğum Ayı (${m.B}) ile ${m.B1} arasındaki geçiş enerjisidir.` },
        { id: 'B1', num: m.B1, title: 'Yetenek Odak Noktası (B1)', meaning: `${n(m.B1)} — Derin odak ve yetenekleri somutlaştırma enerjin.`, connection: `Gökyüzü hattından ${m.centerTop} üzerinden merkeze iner.` },
        { id: 'CT', num: m.centerTop, title: 'Üst Merkez Geçişi', meaning: `${n(m.centerTop)} — İlham ve merkez enerji arasındaki köprü.`, connection: `Yetenek (${m.B1}) ile Konfor Alanı (${m.E}) arasındaki bağlantıdır.` },
        { id: 'C2', num: m.C2, title: 'Para Giriş Kapısı (C2)', meaning: `${n(m.C2)} — Kazanç yaratırken ihtiyaç duyduğun esneklik ve cesaret.`, connection: `Maddi Karma (${m.C}) ile ${m.C1} arasındaki geçiş enerjisidir.` },
        { id: 'C1', num: m.C1, title: 'Maddi Karma İç Noktası (C1)', meaning: `${n(m.C1)} — Kariyer sınavların ve maddi potansiyelin.`, connection: `Hem merkeze (${m.E}) hem de Para Kanalına (${m.moneyPoint}) bağlanır.` },
        { id: 'CR', num: m.centerRight, title: 'Sağ Denge Geçişi', meaning: `${n(m.centerRight)} — Kişisel enerji ile maddi dünya arasındaki köprü.`, connection: `Merkez (${m.E}) ile Sağ İç (${m.centerRightInner}) arasındaki ara enerjidir.` },
        { id: 'CRI', num: m.centerRightInner, title: 'Soy Merkezi / Sağ İç', meaning: `${n(m.centerRightInner)} — Tüm soy hatlarının ortak merkez frekansı.`, connection: 'F, G, H ve I köşelerinin toplamından doğar.' },
        { id: 'D2', num: m.D2, title: 'Karmik Kuyruk Orta (D2)', meaning: `${n(m.D2)} — Karmik sınavda öğreneceğin temel tutum.`, connection: `Karmik Görev (${m.D}) ile üst kuyruk (${m.D1}) arasındaki bağlantıdır.` },
        { id: 'D1', num: m.D1, title: 'Karmik Kuyruk Üst (D1)', meaning: `${n(m.D1)} — Sınavı dönüştürdüğünde açılan potansiyel.`, connection: `Doğrudan Aşk Kanalına (${m.lovePoint}) ve Konfor Alanına (${m.E}) bağlanır.` },
      ],
    },
    {
      group: '4. Soy Hattı Ara Enerjileri (İç & Dış)',
      color: '#9AE6B4',
      items: [
        { id: 'F2', num: m.F2, title: 'Erkek Soy Hattı Dış (F2)', meaning: `${n(m.F2)} — ${t(m.F2)}`, connection: `F (${m.F}) ile F1 (${m.F1}) arasındaki ara enerji.` },
        { id: 'F1', num: m.F1, title: 'Erkek Soy Hattı İç (F1)', meaning: `${n(m.F1)} — ${t(m.F1)}`, connection: `F (${m.F}) ile Soy Merkezi (${m.ancestralCenter}) arasındaki bağlantı.` },
        { id: 'G2', num: m.G2, title: 'Kadın Soy Hattı Dış (G2)', meaning: `${n(m.G2)} — ${t(m.G2)}`, connection: `G (${m.G}) ile G1 (${m.G1}) arasındaki ara enerji.` },
        { id: 'G1', num: m.G1, title: 'Kadın Soy Hattı İç (G1)', meaning: `${n(m.G1)} — ${t(m.G1)}`, connection: `G (${m.G}) ile Soy Merkezi (${m.ancestralCenter}) arasındaki bağlantı.` },
        { id: 'H2', num: m.H2, title: 'Erkek Soy Hattı Alt Dış (H2)', meaning: `${n(m.H2)} — ${t(m.H2)}`, connection: `H (${m.H}) ile H1 (${m.H1}) arasındaki ara enerji.` },
        { id: 'H1', num: m.H1, title: 'Erkek Soy Hattı Alt İç (H1)', meaning: `${n(m.H1)} — ${t(m.H1)}`, connection: `H (${m.H}) ile Soy Merkezi (${m.ancestralCenter}) arasındaki bağlantı.` },
        { id: 'I2', num: m.I2, title: 'Kadın Soy Hattı Alt Dış (I2)', meaning: `${n(m.I2)} — ${t(m.I2)}`, connection: `I (${m.I}) ile I1 (${m.I1}) arasındaki ara enerji.` },
        { id: 'I1', num: m.I1, title: 'Kadın Soy Hattı Alt İç (I1)', meaning: `${n(m.I1)} — ${t(m.I1)}`, connection: `I (${m.I}) ile Soy Merkezi (${m.ancestralCenter}) arasındaki bağlantı.` },
      ],
    },
    {
      group: '5. Aşk & Para Kanalı',
      color: '#F687B3',
      items: [
        { id: 'LOVE', num: m.lovePoint, title: 'Aşk Kanalı (♥)', meaning: `${n(m.lovePoint)} — ${getArcanaInfo(m.lovePoint).love}`, connection: `Karmik Kuyruk üst (${m.D1}) ile Denge Noktası (${m.channelBalance}) birleşiminden doğar.` },
        { id: 'BAL', num: m.channelBalance, title: 'Kanal Denge Noktası', meaning: `${n(m.channelBalance)} — İlişkiler ve kazanç arasındaki anahtar denge enerjisi.`, connection: `Aşk (${m.lovePoint}) ve Para (${m.moneyPoint}) kanallarını birbirine bağlar.` },
        { id: 'MONEY', num: m.moneyPoint, title: 'Para Kanalı ($)', meaning: `${n(m.moneyPoint)} — ${getArcanaInfo(m.moneyPoint).money}`, connection: `Maddi Karma (${m.C1}) ile Denge Noktası (${m.channelBalance}) birleşiminden doğar.` },
      ],
    },
  ];
}

/**
 * İki kişinin matrisini birleştirerek Ortak İlişki Matrisi üretir.
 */
export function calculateCompatibility(m1, m2) {
  const A = reduceTo22((m1.A || 0) + (m2.A || 0));
  const B = reduceTo22((m1.B || 0) + (m2.B || 0));
  const C = reduceTo22((m1.C || 0) + (m2.C || 0));
  const D = reduceTo22((m1.D || 0) + (m2.D || 0));
  const E = reduceTo22((m1.E || 0) + (m2.E || 0));

  const F = reduceTo22(A + B);
  const G = reduceTo22(B + C);
  const H = reduceTo22(C + D);
  const I = reduceTo22(D + A);

  const ancestralCenter = reduceTo22(F + G + H + I);

  const F1 = reduceTo22(F + ancestralCenter);
  const F2 = reduceTo22(F + F1);

  const G1 = reduceTo22(G + ancestralCenter);
  const G2 = reduceTo22(G + G1);

  const H1 = reduceTo22(H + ancestralCenter);
  const H2 = reduceTo22(H + H1);

  const I1 = reduceTo22(I + ancestralCenter);
  const I2 = reduceTo22(I + I1);

  const A1 = reduceTo22(A + E);
  const A2 = reduceTo22(A + A1);

  const B1 = reduceTo22(B + E);
  const B2 = reduceTo22(B + B1);

  const C1 = reduceTo22(C + E);
  const C2 = reduceTo22(C + C1);

  const D1 = reduceTo22(D + E);
  const D2 = reduceTo22(D + D1);

  const centerLeft = reduceTo22(A1 + E);
  const centerTop = reduceTo22(B1 + E);

  const centerRightInner = ancestralCenter;
  const centerRight = reduceTo22(E + centerRightInner);

  const channelBalance = reduceTo22(D1 + C1);
  const lovePoint = reduceTo22(D1 + channelBalance);
  const moneyPoint = reduceTo22(C1 + channelBalance);

  const karmicTail = [D, D2, D1];
  const passion = reduceTo22((m1.lovePoint || 0) + (m2.lovePoint || 0));

  const jointMatrix = {
    A, B, C, D, E,
    F, G, H, I,
    ancestralCenter,
    F1, F2, G1, G2, H1, H2, I1, I2,
    A1, A2, B1, B2, C1, C2, D1, D2,
    centerLeft, centerTop, centerRightInner, centerRight,
    channelBalance,
    lovePoint,
    moneyPoint,
    passion,
    karmicTail,
  };

  return {
    jointMatrix,
    center: E,
    purpose: B,
    communication: B,
    love: lovePoint,
    passion,
    money: moneyPoint,
    home: C,
    karma: D,
    karmicTail,
    growth: channelBalance,
  };
}