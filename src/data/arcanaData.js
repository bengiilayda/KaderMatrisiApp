// Kullanılan metodoloji: Klasik 22 Arkana Kader Matrisi (8 = Adalet, 11 = Güç)
export const ARCANA_DATA = {
  1: {
    name: 'Büyücü', theme: 'Liderlik & Yaratım',
    desc: 'Öncü enerji, yeni başlangıçlar ve fikirleri gerçeğe dönüştürme gücü.',
    light: 'Yaratıcılık, özgüven, vizyonerlik, ilk adımı atma cesareti.',
    shadow: 'Bencillik, manipülasyon, sabırsızlık, başkalarını küçümseme.',
    love: 'İlişkide heyecan ve öncülük ister; ilgi gördüğünde çok cömerttir.',
    money: 'Kendi işini kurma, girişimcilik, teknoloji ve özgün projelerden kazanç.',
    chakra: 'Kendi iradeni fark et ve fikirlerini ertelemeden hayata geçir.',
    balance: 'Başkalarını dinlemeyi öğren, gücünü paylaşmaya açık ol.'
  },
  2: {
    name: 'Başrahibe', theme: 'Sezgi & Bilgelik',
    desc: 'Güçlü içgörü, diplomasi ve gizli bilgileri kavrama yeteneği.',
    light: 'Derin sezgi, sakinlik, şifacılık, iyi dinleme ve uyum.',
    shadow: 'İçe kapanma, kararsızlık, pasif-agresif tutum, sırlara sığınma.',
    love: 'Duygusal güven ve derin bağ arar; yüzeysel ilişkilerden çabuk yorulur.',
    money: 'Psikoloji, danışmanlık, araştırma, eğitim ve analiz alanlarından gelir.',
    chakra: 'İç sesine güven ama kendini dünyadan tamamen soyutlama.',
    balance: 'Duygularını açıkça ifade et ve net kararlar al.'
  },
  3: {
    name: 'İmparatoriçe', theme: 'Bereket & Yaratıcılık',
    desc: 'Üretkenlik, estetik algı, şefkat ve maddi/manevi bolluk enerjisi.',
    light: 'Bolluk, zarafet, yaratıcı zeka, koruyuculuk ve doğurganlık.',
    shadow: 'Aşırı kontrol, kıskançlık, sahiplenme ve başkalarına bağımlılık.',
    love: 'Şefkatli ve romantik bir partnerdir; değerli hissetmek ister.',
    money: 'Estetik, tasarım, güzellik, emlak, yönetim ve yaratıcı sektörler.',
    chakra: 'Üretmekten ve almaktan keyif al; kendine de zaman ayır.',
    balance: 'Kontrolü bırak ve sevdiklerine alan tanı.'
  },
  4: {
    name: 'İmparator', theme: 'Otorite & Düzen',
    desc: 'Sorumluluk alma, stratejik düşünme ve sağlam temeller kurma gücü.',
    light: 'Disiplin, kararlılık, liderlik, güvenilirlik ve problem çözme.',
    shadow: 'Katılık, inatçılık, otoriterlik ve duyguları bastırma.',
    love: 'Koruyucu ve sadıktır; ilişkide netlik ve saygı arar.',
    money: 'Yönetim, mühendislik, finans, kurumsal yapı ve liderlik pozisyonları.',
    chakra: 'Sağlam kurallar kur ama esnekliği kaybetme.',
    balance: 'Duygularını göstermekten çekinme, kontrolü paylaş.'
  },
  5: {
    name: 'Aziz', theme: 'Öğrenme & Gelenek',
    desc: 'Bilgiyi aktarma, mantıklı düzen ve manevi/akademik rehberlik.',
    light: 'Bilgelik, dürüstlük, öğreticilik, sistemli düşünme ve sadakat.',
    shadow: 'Aşırı yargılama, değişime direnç, mükemmeliyetçilik ve dogmatizm.',
    love: 'Geleneksel güven, ortak değerler ve zihinsel uyum önceliğidir.',
    money: 'Eğitim, akademi, hukuk, yazılım mimarisi ve danışmanlık.',
    chakra: 'Öğrendiğin bilgiyi sadeleştir ve başkalarına aktar.',
    balance: 'Farklı görüşlere açık ol, "tek doğru benimki" düşüncesinden çık.'
  },
  6: {
    name: 'Âşıklar', theme: 'Uyum & İlişkiler',
    desc: 'Seçim yapma, güzellik arayışı, sosyallik ve kalp odaklı kararlar.',
    light: 'Empati, çekim, estetik, iletişim ve sevgi dolu yaklaşım.',
    shadow: 'Kararsızlık, onay bağımlılığı, yüzeysellik ve pişmanlık.',
    love: 'Aşk hayatının merkezindedir; romantizm ve ruhsal uyum arar.',
    money: 'Medya, iletişim, halkla ilişkiler, tasarım ve ortaklı işler.',
    chakra: 'Kalbinle karar ver ama kendi değerini başkasının onayına bağlama.',
    balance: 'Karar aldıktan sonra arkana bakma, kendine güven.'
  },
  7: {
    name: 'Savaş Arabası', theme: 'Hedef & Hareket',
    desc: 'Kararlılık, zafer odaklılık, seyahat ve ekibi hedefe taşıma enerjisi.',
    light: 'İrade, dinamizm, odaklanma, liderlik ve hızlı ilerleme.',
    shadow: 'Acelecilik, öfke, aşırı rekabet, yönünü kaybetme ve tükenmişlik.',
    love: 'Aşkta hareket ve ortak hedefler ister; özgürlüğüne saygı bekler.',
    money: 'Lojistik, uluslararası işler, proje yönetimi, teknoloji ve girişimler.',
    chakra: 'Enerjini net bir hedefe yönlendir, aynı anda her yere koşma.',
    balance: 'Dinlenmeyi ve süreci yönetmeyi öğren.'
  },
  8: {
    name: 'Adalet', theme: 'Denge & Karma',
    desc: 'Neden-sonuç yasasını anlama, dürüstlük ve sistemli düşünme.',
    light: 'Adalet duygusu, objektiflik, sorumluluk, denge ve analiz gücü.',
    shadow: 'Aşırı eleştiri, suçlama, katı kurallar ve kendini sürekli yargılama.',
    love: 'Dürüstlük ve eşitlik en temel şartıdır; haksızlığa tahammülü yoktur.',
    money: 'Hukuk, finans, denetim, veri analizi, sistem kurma ve yönetim.',
    chakra: 'Her olayın bir neden-sonuç dengesi olduğunu kabul et.',
    balance: 'Kendine ve başkalarına karşı daha şefkatli ol.'
  },
  9: {
    name: 'Ermiş', theme: 'Derinlik & Bilgelik',
    desc: 'İçsel yolculuk, analiz yeteneği, kendi kendine yetebilme ve olgunluk.',
    light: 'Bilgelik, derin odak, sadakat, stratejik düşünme ve araştırma.',
    shadow: 'Aşırı yalnızlık, güvensizlik, bilgisini paylaşmama ve içine kapanma.',
    love: 'Zihinsel derinlik ve sadakat arar; güvenmek zaman alır.',
    money: 'Araştırma, yazılım, akademi, yazarlık ve uzmanlık gerektiren işler.',
    chakra: 'Yalnızlık sana güç verir ama dünyayla bağını koparma.',
    balance: 'Bilgini ve sevgini çevrendekilerle paylaş.'
  },
  10: {
    name: 'Kader Çarkı', theme: 'Şans & Akış',
    desc: 'Doğru zamanda doğru yerde olma, değişime uyum ve rahat akış.',
    light: 'Şans, esneklik, iyimserlik, fırsatları yakalama ve akışta kalma.',
    shadow: 'Tembellik, erteleme, kararsızlık ve sürekli dışarıdan mucize bekleme.',
    love: 'Sürpriz karşılaşmalar ve akışta gelişen ilişkiler yaşar.',
    money: 'Esnek saatli işler, serbest çalışma (freelance), seyahat ve ticaret.',
    chakra: 'Değişime direnme, fırsat çıktığında harekete geç.',
    balance: 'Akışta kalırken küçük de olsa günlük disiplin oluştur.'
  },
  11: {
    name: 'Güç', theme: 'Dayanıklılık & Potansiyel',
    desc: 'Yüksek yaşam enerjisi, zorlukları iradeyle aşma ve çalışkanlık.',
    light: 'Cesaret, yüksek enerji, liderlik, dayanıklılık ve koruyuculuk.',
    shadow: 'Öfke, baskıcılık, tükenmişlik ve her şeyi tek başına yapma inadı.',
    love: 'Tutkulu ve güçlü bir sevgisi vardır; baskı kurmadan sevmeyi öğrenmelidir.',
    money: 'Liderlik, spor, teknoloji, yönetim ve yüksek enerji isteyen projeler.',
    chakra: 'Gücünü yumuşaklıkla birleştir, zorla değil iknayla ilerle.',
    balance: 'Fiziksel hareketle enerjini boşalt ve dinlen.'
  },
  12: {
    name: 'Asılan Adam', theme: 'Hizmet & Yeni Bakış',
    desc: 'Farklı açıdan görebilme, empati, yaratıcılık ve fedakârlık dengesi.',
    light: 'Yüksek empati, yaratıcı bakış açısı, merhamet ve özgün fikirler.',
    shadow: 'Kurban rolü, aşırı fedakârlık, "hayır" diyememe ve atalet.',
    love: 'Karşısındakine çok verir; sınır koymadığında yıpranabilir.',
    money: 'Sanat, psikoloji, tasarım, sosyal projeler ve yardım alanları.',
    chakra: 'Başkalarına yardım etmeden önce kendi enerjini koru.',
    balance: 'Kendi ihtiyaçlarına öncelik vermeyi ve hayır demeyi öğren.'
  },
  13: {
    name: 'Ölüm', theme: 'Dönüşüm & Yenilenme',
    desc: 'Eskiyi bırakıp yeniyi başlatma, kriz yönetimi ve güçlü adaptasyon.',
    light: 'Kriz çözme, hızlı dönüşüm, cesaret, derin farkındalık ve yenilikçilik.',
    shadow: 'Değişim korkusu, bitmiş şeylere tutunma, karamsarlık ve yıkıcılık.',
    love: 'Dönüştürücü ve derin ilişkiler yaşar; toksik bağları kesmelidir.',
    money: 'Kriz yönetimi, tıp, psikoloji, yeniden yapılandırma ve yenilikçi işler.',
    chakra: 'Biten şeylere teşekkür et ve yeniye yer aç.',
    balance: 'Korkularının üzerine git ve değişimi bir fırsat olarak gör.'
  },
  14: {
    name: 'Denge', theme: 'Sanat & Şifa',
    desc: 'İç huzur, sabır, duygusal olgunluk ve zarif denge kurma yeteneği.',
    light: 'Uyum, sabır, sanatsal yetenek, şifa ve ölçülü yaklaşım.',
    shadow: 'Aşırı uçlarda gezme, sabırsızlık, duygusal dengesizlik ve erteleme.',
    love: 'Huzurlu, anlayışlı ve ruhsal derinliği olan ilişkileri sever.',
    money: 'Sanat, tasarım, terapi, edebiyat, iletişim ve danışmanlık.',
    chakra: 'Acele etme; her şey kendi ideal ritminde olgunlaşır.',
    balance: 'Günlük rutinlerinde ölçülülük ve nefes dengesi kur.'
  },
  15: {
    name: 'Şeytan', theme: 'Çekim & Güç',
    desc: 'Yüksek karizma, insanları okuma yeteneği, maddi potansiyel ve sınavlar.',
    light: 'Karizma, yüksek sezgi, maddi başarı potansiyeli ve derin anlayış.',
    shadow: 'Bağımlılık, manipülasyon, öfke, kıskançlık ve aşırı materyalizm.',
    love: 'Çok yoğun çekim yaratır; güç savaşlarından uzak durmalıdır.',
    money: 'Finans, lüks sektörler, satış, pazarlama, medya ve büyük yatırımlar.',
    chakra: 'İnsanların ve kendinin gölge yönlerini yargılamadan fark et.',
    balance: 'Arzularını yönet, kontrolün sende olduğundan emin ol.'
  },
  16: {
    name: 'Kule', theme: 'Uyanış & İnşa',
    desc: 'Eski kalıpları yıkıp daha sağlam bir yaşam kurma, ruhsal sıçrama.',
    light: 'Cesaret, yenilikçilik, gerçeği görme ve sağlam temeller atma.',
    shadow: 'Ani öfke, kaosa çekilme, eski düzeni yıkmaktan korkma.',
    love: 'Sarsıcı ama uyandırıcı ilişkiler yaşar; dürüstlük şarttır.',
    money: 'Mimarlık, inşaat, teknoloji, kriz danışmanlığı ve dönüşüm projeleri.',
    chakra: 'Yıkılan her şey daha sağlamını kurmak için bir fırsattır.',
    balance: 'Kriz beklemeden küçük değişimleri gönüllü yap.'
  },
  17: {
    name: 'Yıldız', theme: 'İlham & Parlama',
    desc: 'Yetenekleri sergileme, umut, yaratıcılık ve toplumda görünür olma.',
    light: 'İlham, yaratıcılık, popülerlik, zarafet ve yüksek umut.',
    shadow: 'Özgüven eksikliği, görünür olmaktan korkma veya aşırı kibir.',
    love: 'Parlak ve ilham veren bir partnerdir; değerini bilmeli.',
    money: 'Sanat, sosyal medya, tasarım, sahne, iletişim ve özgün markalar.',
    chakra: 'Yeteneklerini saklama, ışığını paylaşmaktan çekinme.',
    balance: 'Gerçekçi hedefler koyarak hayallerini somutlaştır.'
  },
  18: {
    name: 'Ay', theme: 'Hayal Gücü & Sezgi',
    desc: 'Bilinçaltı gücü, çekim yasası ve korkuları dönüştürme potansiyeli.',
    light: 'Hayal gücü, güçlü sezgi, çekim enerjisi ve derin empati.',
    shadow: 'Kaygı, kuruntu, korkular, belirsizlik ve aldanma.',
    love: 'Derin duygular ve gizem arar; açık iletişim korkularını azaltır.',
    money: 'Psikoloji, astroloji, yaratıcı yazarlık, sanat ve dijital tasarım.',
    chakra: 'Korkularını gerçeğin yerine koyma, sezginle kaygını ayır.',
    balance: 'Düşüncelerini yazıya dökerek zihnini netleştir.'
  },
  19: {
    name: 'Güneş', theme: 'Neşe & Bolluk',
    desc: 'Sıcakkanlılık, büyük başarı, cömertlik ve çevreyi aydınlatma.',
    light: 'Neşe, liderlik, bolluk, özgüven ve pozitif çekim.',
    shadow: 'Aşırı baskı, tükenmişlik, kibir ve kendini sürekli suçlama.',
    love: 'Sıcak, açık ve cömert bir sevgisi vardır; mutlu etmek ister.',
    money: 'Yönetim, girişimcilik, liderlik, medya ve büyük ölçekli projeler.',
    chakra: 'Başarılarını kutla ve enerjini dengeli dağıt.',
    balance: 'Mükemmel olmaya çalışma, anın tadını çıkar.'
  },
  20: {
    name: 'Mahkeme', theme: 'Uyanış & Aile Bağı',
    desc: 'Köklerle şifalanma, güçlü sezgi ve büyük resmi görebilme.',
    light: 'Uyanış, güçlü sezgi, aileyle derin bağ ve topluma fayda.',
    shadow: 'Aileye kırgınlık, geçmişe takılma ve başkalarını yargılama.',
    love: 'Aile değerleri ve uzun vadeli güven ön plandadır.',
    money: 'Hukuk, aile işleri, tarih, bilgi sistemleri, danışmanlık ve iletişim.',
    chakra: 'Geçmişi affet ve kendi yolunu özgürce çiz.',
    balance: 'Ailenden aldığın iyi özellikleri koru, yükleri bırak.'
  },
  21: {
    name: 'Dünya', theme: 'Bütünlük & Özgürlük',
    desc: 'Sınırları aşma, küresel projeler, yabancı kültürler ve tamamlanma.',
    light: 'Vizyonerlik, küresel bakış, huzur, özgürlük ve bütünlük.',
    shadow: 'Sınır koyma, küçük düşünme, yabancı düşmanlığı ve erteleme.',
    love: 'Farklı kültürlerden veya uzak yerlerden bağlantılar olabilir.',
    money: 'Uluslararası şirketler, yazılım, uzaktan çalışma, turizm ve ticaret.',
    chakra: 'Büyük düşün; sınırlar çoğunlukla zihnindedir.',
    balance: 'Küresel vizyonunu küçük günlük adımlarla destekle.'
  },
  22: {
    name: 'Deli', theme: 'Özgürlük & Güven',
    desc: 'Hafiflik, korkusuz yeni başlangıçlar, mizah ve hayata güvenme.',
    light: 'Özgürlük, yaratıcılık, espri anlayışı, yenilikçilik ve cesaret.',
    shadow: 'Sorumsuzluk, düzensizlik, kaçış ve bağlılık korkusu.',
    love: 'Eğlenceli ve özgür bir ilişki ister; kısıtlanmaktan kaçınır.',
    money: 'Serbest çalışma, seyahat, yaratıcı içerik ve yeni nesil teknoloji.',
    chakra: 'Hayata güven ama sorumluluklarından tamamen kaçma.',
    balance: 'Özgürlüğünü korurken temel sınırlarını belirle.'
  },
};

export function getArcanaInfo(number) {
  return ARCANA_DATA[number] || ARCANA_DATA[1];
}

// Yeni eklenen soy hattı ve merkez geçiş düğümlerinin bağlam notları (tüm doğum tarihleri için geçerli)
export const NODE_CONTEXT_NOTES = {
  F2: 'Baba soy hattı dış ara noktası: Ailedeki görünürlük, otorite ve ego/başarı beklentisinin ilk yansıması.',
  G2: 'Anne soy hattı dış ara noktası: Ailedeki gelenek, sorumluluk ve mükemmellik kalıbının ilk yansıması.',
  H2: 'Baba soy hattı alt dış noktası: Maddi mirasta irade, mücadele ve yük paylaşımı teması.',
  I2: 'Anne soy hattı alt dış noktası: Maddi köklerde yön, hareket ve kontrol dengesi.',
  centerTop: 'Üst merkez geçişi: Ruhsal potansiyel ile merkez (E) arasındaki görünürlük/ilham köprüsü.',
  centerRightInner: 'Soy merkezi / sağ iç geçiş: Ata hatlarının ortak frekansının merkeze bağlandığı nokta.',
};

export function getNodeContextNote(nodeKey) {
  return NODE_CONTEXT_NOTES[nodeKey] || null;
}

// Karmik Kuyruk ve özel kombinasyon sözlüğü
export const COMBINATION_DICTIONARY = {
  '13-6-20': {
    title: 'Dönüşüm, Seçimler ve Aile Bağı',
    summary: 'Eski kalıpları bırakıp kalpten seçimler yapma ve aile/soy temalarını şifalandırma dersi.',
  },
  '8-6-20': {
    title: 'Adalet, İlişkiler ve Soy',
    summary: 'İlişkilerde dürüstlük ve denge kurarak aile geçmişinden gelen döngüleri dönüştürme.',
  },
  '15-18-6': {
    title: 'Arzular, Bilinçaltı ve Aşk',
    summary: 'Tutku ve kaygıları fark ederek ilişkilerde sağlıklı sınırlar ve güven inşa etme.',
  },
  '17-19-21': {
    title: 'İlham, Başarı ve Tamamlanma',
    summary: 'Yetenekleri görünür kılıp küresel ölçekte etki yaratma ve bolluk akışı.',
  },
  '4-8-10': {
    title: 'Düzen, Sorumluluk ve Değişim',
    summary: 'Sağlam sistemler kurarken hayatın getirdiği sürprizlere ve akışa uyum sağlama.',
  },
  '13-7-21': {
    title: 'Dönüşüm, İrade ve Sınırları Aşma',
    summary: 'Eski kalıpları bırakıp net bir hedefle (7) daha geniş bir vizyona ve bütünlüğe (21) açılma hattı.',
  },
};

export function getCombinationInterpretation(tailArray) {
  const key = tailArray.join('-');
  if (COMBINATION_DICTIONARY[key]) {
    return COMBINATION_DICTIONARY[key];
  }
  const [a, b, c] = tailArray;
  return {
    title: `${getArcanaInfo(a).name} • ${getArcanaInfo(b).name} • ${getArcanaInfo(c).name}`,
    summary: `Bu üçlüde ${getArcanaInfo(a).theme}, ${getArcanaInfo(b).theme} ve ${getArcanaInfo(c).theme} temaları birleşir. Gölge yönleri fark edip dengelediğinde yaşamında güçlü bir sıçrama yaratır.`,
  };
}