const FALLBACK = [
  'Bugün sezgilerinle mantığın arasındaki denge yeni bir kapı açabilir.',
  'Küçük bir adım, beklediğinden daha kalıcı bir dönüşüm başlatır.',
  'Geçmişin dersini al, bugünün ritmine odaklan.',
  'Net bir niyet, karmaşık görünen tüm düğümleri sadeleştirir.',
];

export async function fetchDailyCosmicQuote() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4500);

  try {
    const res = await fetch('https://zenquotes.io/api/today', { signal: controller.signal });
    if (!res.ok) throw new Error('HTTP');
    const data = await res.json();
    const item = Array.isArray(data) ? data[0] : null;
    if (item?.q) {
      return { text: item.q, author: item.a || 'Kozmik Akış', source: 'api' };
    }
    throw new Error('EMPTY');
  } catch {
    const i = new Date().getDate() % FALLBACK.length;
    return { text: FALLBACK[i], author: 'Kader Matrisi Rehberi', source: 'fallback' };
  } finally {
    clearTimeout(timer);
  }
}
