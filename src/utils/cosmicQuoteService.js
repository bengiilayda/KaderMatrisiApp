const FALLBACK_TR = [
  'Bugün sezgilerinle mantığın arasındaki denge yeni bir kapı açabilir.',
  'Küçük bir adım, beklediğinden daha kalıcı bir dönüşüm başlatır.',
  'Geçmişin dersini al, bugünün ritmine odaklan.',
  'Net bir niyet, karmaşık görünen tüm düğümleri sadeleştirir.',
];

function getDailyFallbackTr() {
  const now = new Date();
  const dayKey =
    now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
  return FALLBACK_TR[dayKey % FALLBACK_TR.length];
}

export async function fetchDailyCosmicQuote() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4500);

  try {
    const res = await fetch('https://zenquotes.io/api/today', {
      signal: controller.signal,
    });
    if (!res.ok) throw new Error('HTTP');
    const data = await res.json();
    const item = Array.isArray(data) ? data[0] : null;
    if (item?.q) {
      return {
        text: getDailyFallbackTr(),
        apiQuote: item.q,
        author: 'Kader Matrisi Rehberi',
        source: 'api+tr',
      };
    }
    throw new Error('EMPTY');
  } catch {
    return {
      text: getDailyFallbackTr(),
      apiQuote: null,
      author: 'Kader Matrisi Rehberi',
      source: 'fallback',
    };
  } finally {
    clearTimeout(timer);
  }
}