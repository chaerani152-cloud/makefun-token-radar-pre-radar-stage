// Pre Radar Stage: shows board.json (data.js) with no internet.
// All numbers come from the board; the page recomputes one row
// to prove its value matches the board.
//
// Languages: English is the default (international audience),
// plus Indonesian, Spanish, Portuguese, Chinese (Simplified) and
// Arabic (right-to-left). Protocol names, categories, chains and
// numbers are data and stay unchanged. Farm steps, risk notes and
// the held-out/integrity sentences that come from the board data
// stay in English in the data; the UI chrome around them is
// translated. Farm steps are generated model text — translating
// them by hand for 6 languages would risk gibberish, so only
// their heading and time labels are translated.

const DATA = window.PRE_RADAR_STAGE;
const rows = DATA.rows;
const meta = DATA.meta;

const LANGS = ['en', 'id', 'es', 'pt', 'zh', 'ar'];
const I18N = {
  en: {
    eyebrow: 'Token launch radar · Frozen data, 14 Nov 2026',
    tagline: 'Which protocols have no token yet, and roughly how much would they be worth if they launched one?',
    step1b: '1. See', step1: 'the top 10 below',
    step2b: '2. Search & filter', step2: 'for what you want',
    step3b: '3. Click', step3: 'a protocol for its detail',
    factSnapshot: 'Snapshot', factSource: 'Source', factFloor: 'Floor',
    factWatchlist: 'Watchlist', factRows: 'Board rows',
    warning: 'The implied value is a model result, not a price and not a promise that a token will exist. There is no promised return, airdrop date, or launch date on this page.',
    checksSummary: 'Evidence & trust — click to view',
    heldoutTitle: 'Held-out test', integrityTitle: 'All 758 protocols accounted for',
    evidenceTitle: 'Evidence at a glance', evidenceHeldout: 'Held-out', evidenceIntegrity: 'Accounted for', evidencePeer: 'Peer token rate', evidenceTokenOdds: 'Token-odds (proxy)', evidenceFarm: 'Value per work hour',
    tokenOddsTitle: 'Token-odds check (proxy — not future launches)', valTrain: 'Train on', valTest: 'Test on', valAuc: 'AUC', valBrier: 'Brier', valWithToken: 'With token',
    dCost: 'Estimated farm cost (ESTIMATE)', costText: 'Estimated gas {gas} ({actions} on-chain actions × {gasEach} assumed gas per action). Estimated cost per hour {perHour}. Net per hour {net} — a model ratio, not a real return.', costNote: 'Gas is an ESTIMATE from a stated assumption ($2 per on-chain action on Ethereum, $0.50 elsewhere), not a measured gas price and not snapshot data. The deposit is capital put in, not a fee.',
    depositOutlay: 'Estimated outlay with this deposit: {outlay} (deposit {deposit} + estimated gas {gas}).',
    themeDark: 'Dark', themeLight: 'Light', exportCsv: 'Export CSV', exportJson: 'Export JSON', thVerdict: 'Verdict',
    verdictConsider: 'Consider', verdictWatch: 'Watch', verdictSkip: 'Skip', verdictNote: 'The verdict is a model label, not investment advice.',
    validationTitle: 'Validation — the numbers behind the ranking', validationNote: 'Two held-out splits and one factor at a time, shown as tables. No chart is drawn, because no number here is invented.',
    valSplit: 'Split', valProtocols: 'Protocols', valWatchlist: 'Watchlist', valTop40: 'In top 40', valCorr: 'Correlation', valFactor: 'Factor', valTop10: 'Top 10 kept',
    dDeposit: 'Try a deposit amount', depositNote: 'The farm plan uses $50–$250 of capital by TVL. Move the slider to see what the same protocol looks like with your own deposit.', depositPerDollar: 'Implied value per $1 deposited', depositExpected: 'Peer-weighted value per $1 deposited',
    dSensitivity: 'Sensitivity — what moves this number', sensChange: 'Change', sensImplied: 'Implied value', sensTvlUp: 'TVL +10%', sensTvlDown: 'TVL −10%', sensChangeUp: '7-day change +10 points', sensChangeDown: '7-day change −10 points', sensAgeUp: 'Age +180 days', sensAgeDown: 'Age −180 days', sensChainUp: 'One more chain', sensChainDown: 'One fewer chain', sensBase: 'As it is now',
    heldout2Title: 'Second held-out test (by age)', heldout2Method: 'Second split, by age: older half vs newer half, cut at the median age of the snapshot protocols. Same top-40 test as the first split, on a cut unrelated to slugs.',
    factorTitle: 'Each factor tested on its own', factorLine: '{f}: rank correlation {s} without it; {n} of the top 10 stay in the top 10.',
    dExpected: 'Peer-weighted value', expectedText: 'Implied value × peer token rate ({p}% of {n} peers in {c} already have a token): {v}. A weighted model number, not a forecast.',
    stageTitle: 'Top 10', stageHint: 'Click a card to see the detail, how it is calculated, and its work plan.',
    boardTitle: 'Full List', boardHint: 'Search, filter, then sort. Everything you need is in one place.',
    searchLabel: 'Search', searchPlaceholder: 'Search name, category, or chain…',
    chainLabel: 'Chain', allChains: 'All chains', catLabel: 'Category', allCats: 'All categories',
    growthLabel: 'Growth', growthAll: 'All', growthUp: 'Up only', growthDown: 'Down only',
    tvlLabel: 'Minimum TVL', any: 'Any', ageLabel: 'Minimum age',
    age90: '90 days+', age365: '1 year+', age730: '2 years+',
    clearFilters: 'Clear filters', sortLabel: 'Sort:',
    sortImplied: 'Implied value', sortFarmHour: 'Value per work hour', sortTvl: 'TVL',
    sortChange: '7-day change', sortAge: 'Age', sortName: 'Name',
    compareBtn: 'Compare', compareClear: 'Clear',
    thProtocol: 'Protocol', thCategory: 'Category', th7d: '7 days', thAge: 'Age',
    thChains: 'Chains', thImplied: 'Implied value', thPerHour: '$/work hour',
    thScore: 'Score', thRisk: 'Risk',
    closeBtn: 'Close', dFormula: 'How this number is calculated', dRange: 'Rank range',
    dPeer: 'Odds from similar protocols', dVerdict: 'Value per work hour',
    dRisk: 'What to watch out for', dFarm: 'Work plan (6 steps)',
    footer: 'Data: frozen DefiLlama snapshot from 14 Nov 2026. This page fetches no data from the internet.',
    noCategory: 'No category', watchlist: 'Watchlist', scoreWord: 'Score',
    billion: 'Billion', million: 'Million',
    daysWord: 'days', yearsWord: 'yrs', hoursWord: 'hours', minutesWord: 'minutes',
    riskSafe: 'Safe', riskCaution: 'Watch', riskRisky: 'Risky',
    countShown: '{n} of {total} rows shown.',
    compareSelected: '{n} selected (max 3).',
    compareMax: 'Compare at most 3 protocols at a time.',
    compareAria: 'Compare {name}',
    peerNone: 'No peer group',
    peerText: '{p}% of {n} peers in {c} already have a token ({h} of {n})',
    rankWord: 'Rank', rangeWord: 'range',
    growthFactor: 'Growth factor', maturityFactor: 'Maturity factor', spreadFactor: 'Spread factor',
    perWorkHour: 'per work hour, over', modelRatio: '(a model ratio, not a return)',
    fBase: '1. Base value', fGrowth: '2. Growth', fMaturity: '3. Maturity', fSpread: '4. Chain spread',
    fResult: 'Result: implied value', fRecalc: 'Recalculated on this page: ',
    fSame: ' (matches)', fDiffers: ' (differs!)',
    fFactor: 'Factor ', fFromChange: ' from the 7-day change ', fClampGrowth: ' (clamped -40% to +80%)',
    fFromAge: ' from age ', fCapAge: ' (capped at 730 days)',
    fFromChains: ' from ', fCapChains: ' chains (max 4 extra chains)',
    rangeText: 'Rank #{r}, with a fair range of #{lo} to #{hi} if its implied value moves 15% either way.',
    peerDetailNone: 'No peer group for this category, so no odds figure is shown.',
    peerDetail: 'Of {n} protocols in the {c} category, {h} already have a token, that is {p}%. This is what happened to similar protocols, not a promise that this one will launch a token.',
    verdictText: 'Total work time {h} ({steps} per step, with the two weekly steps repeated over the hold period). Implied value per work hour {v} is only a model ratio for comparing rows, not a return, wage, or profit.',
    chainsWord: 'chains',
    factProtocols: ' protocols', factRowsWord: ' rows',
    heldoutMethod: 'Split the 758 protocols into two halves by slug (even/odd byte sum). Rank the rankable protocols in each half with the same formula, take each half top 40, and count how many of that half watchlist protocols are in it. Also the Spearman correlation between the half ranking and the full board ranking for those watchlist protocols.',
    heldoutNote: 'This tests whether peer token rates predict which protocols already have a token in this snapshot. It is NOT a test of future launches, because the snapshot has no launch outcomes.',
    heldoutLine: '{half}: {p} protocols, {w} watchlist, {f} of them in that half’s top 40; rank correlation with the full board {s}.',
    heldoutNoCorr: 'not available (too few shared ranks)',
    integrityTotal: '{total} protocols in the snapshot: {on} on the board, {off} not on the board.',
    integrityNote: '{n} rows on the board use a bridge or staking category label. They are on the board because they have no token and pass the ranking rule; the label is shown on the row, not hidden.',
    integrityReason: { 'Already has a token': 'Already has a token', 'Centralised exchange': 'Centralised exchange', 'Versioned name (V2, v2 or 2.0)': 'Versioned name (V2, v2 or 2.0)', 'Wrapped or staked word': 'Wrapped or staked word', 'Exchange prefix': 'Exchange prefix', 'Bridge or staking category': 'Bridge or staking category', 'Rankable but below the board cut': 'Rankable but below the board cut' },
  },
  id: {
    eyebrow: 'Radar peluncuran token · Data beku 14 Nov 2026',
    tagline: 'Protokol mana yang belum punya token, dan berapa kira-kira nilainya kalau diluncurkan?',
    step1b: '1. Lihat', step1: '10 teratas di bawah',
    step2b: '2. Cari & saring', step2: 'sesuai yang kamu mau',
    step3b: '3. Klik', step3: 'satu protokol untuk detailnya',
    factSnapshot: 'Snapshot', factSource: 'Sumber', factFloor: 'Batas bawah',
    factWatchlist: 'Watchlist', factRows: 'Baris di papan',
    warning: 'Nilai tersirat ini adalah hasil model, bukan harga dan bukan janji akan ada token. Tidak ada janji hasil, tanggal airdrop, atau tanggal peluncuran di halaman ini.',
    checksSummary: 'Bukti & kepercayaan — klik untuk melihat',
    heldoutTitle: 'Uji held-out', integrityTitle: 'Semua 758 protokol dipertanggungjawabkan',
    evidenceTitle: 'Bukti sekilas', evidenceHeldout: 'Held-out', evidenceIntegrity: 'Dipertanggungjawabkan', evidencePeer: 'Tingkat token sejenis', evidenceFarm: 'Nilai per jam kerja',
    themeDark: 'Gelap', themeLight: 'Terang', exportCsv: 'Ekspor CSV', exportJson: 'Ekspor JSON', thVerdict: 'Putusan',
    verdictConsider: 'Pertimbangkan', verdictWatch: 'Pantau', verdictSkip: 'Lewati', verdictNote: 'Putusan ini label model, bukan saran investasi.',
    validationTitle: 'Validasi — angka di balik peringkat', validationNote: 'Dua belahan held-out dan satu faktor sekali, ditampilkan sebagai tabel. Tidak ada grafik yang digambar, karena tidak ada angka yang dikarang.',
    valSplit: 'Belahan', valProtocols: 'Protokol', valWatchlist: 'Watchlist', valTop40: 'Masuk 40 teratas', valCorr: 'Korelasi', valFactor: 'Faktor', valTop10: '10 teratas bertahan',
    dDeposit: 'Coba jumlah deposit', depositNote: 'Rencana kerja memakai modal $50–$250 menurut TVL. Geser untuk melihat protokol yang sama dengan depositmu sendiri.', depositPerDollar: 'Nilai tersirat per $1 deposit', depositExpected: 'Nilai tertimbang sejenis per $1 deposit',
    dSensitivity: 'Sensitivitas — apa yang menggerakkan angka ini', sensChange: 'Perubahan', sensImplied: 'Nilai tersirat', sensTvlUp: 'TVL +10%', sensTvlDown: 'TVL −10%', sensChangeUp: 'Perubahan 7 hari +10 poin', sensChangeDown: 'Perubahan 7 hari −10 poin', sensAgeUp: 'Umur +180 hari', sensAgeDown: 'Umur −180 hari', sensChainUp: 'Satu rantai lagi', sensChainDown: 'Satu rantai lebih sedikit', sensBase: 'Seperti sekarang',
    heldout2Title: 'Uji held-out kedua (berdasarkan umur)', heldout2Method: 'Belahan kedua, berdasarkan umur: belahan tua vs belahan baru, dipotong pada umur median protokol snapshot. Uji 40 teratas yang sama dengan belahan pertama, pada potongan yang tidak terkait slug.',
    factorTitle: 'Tiap faktor diuji sendiri', factorLine: '{f}: korelasi peringkat {s} tanpanya; {n} dari 10 teratas tetap di 10 teratas.',
    dExpected: 'Nilai tertimbang sejenis', expectedText: 'Nilai tersirat × tingkat token sejenis ({p}% dari {n} sejenis di {c} sudah punya token): {v}. Angka model tertimbang, bukan ramalan.',
    stageTitle: '10 Teratas', stageHint: 'Klik sebuah kartu untuk melihat detail, cara hitung, dan rencana kerjanya.',
    boardTitle: 'Daftar Lengkap', boardHint: 'Cari, saring, lalu urutkan. Semua yang kamu butuhkan ada di satu tempat.',
    searchLabel: 'Cari', searchPlaceholder: 'Cari nama, kategori, atau rantai…',
    chainLabel: 'Rantai', allChains: 'Semua rantai', catLabel: 'Kategori', allCats: 'Semua kategori',
    growthLabel: 'Pertumbuhan', growthAll: 'Semua', growthUp: 'Naik saja', growthDown: 'Turun saja',
    tvlLabel: 'TVL minimum', any: 'Berapa saja', ageLabel: 'Umur minimum',
    age90: '90 hari+', age365: '1 tahun+', age730: '2 tahun+',
    clearFilters: 'Bersihkan filter', sortLabel: 'Urutkan:',
    sortImplied: 'Nilai tersirat', sortFarmHour: 'Nilai per jam kerja', sortTvl: 'TVL',
    sortChange: 'Perubahan 7 hari', sortAge: 'Umur', sortName: 'Nama',
    compareBtn: 'Bandingkan', compareClear: 'Bersihkan',
    thProtocol: 'Protokol', thCategory: 'Kategori', th7d: '7 hari', thAge: 'Umur',
    thChains: 'Rantai', thImplied: 'Nilai tersirat', thPerHour: '$/jam kerja',
    thScore: 'Skor', thRisk: 'Risiko',
    closeBtn: 'Tutup', dFormula: 'Angka ini dihitung dari', dRange: 'Rentang peringkat',
    dPeer: 'Peluang dari protokol sejenis', dVerdict: 'Nilai per jam kerja',
    dRisk: 'Yang perlu diwaspadai', dFarm: 'Rencana kerja (6 langkah)',
    footer: 'Data: snapshot DefiLlama beku tanggal 14 Nov 2026. Halaman ini tidak mengambil data dari internet.',
    noCategory: 'Tanpa kategori', watchlist: 'Watchlist', scoreWord: 'Skor',
    billion: 'Miliar', million: 'Juta',
    daysWord: 'hari', yearsWord: 'thn', hoursWord: 'jam', minutesWord: 'menit',
    riskSafe: 'Aman', riskCaution: 'Waspada', riskRisky: 'Berisiko',
    countShown: '{n} dari {total} baris ditampilkan.',
    compareSelected: '{n} dipilih (maksimal 3).',
    compareMax: 'Bandingkan maksimal 3 protokol sekaligus.',
    compareAria: 'Bandingkan {name}',
    peerNone: 'Tidak ada kelompok sejenis',
    peerText: '{p}% dari {n} sejenis di {c} sudah punya token ({h} dari {n})',
    rankWord: 'Peringkat', rangeWord: 'kisaran',
    growthFactor: 'Faktor pertumbuhan', maturityFactor: 'Faktor kematangan', spreadFactor: 'Faktor sebaran',
    perWorkHour: 'per jam kerja, selama', modelRatio: '(rasio model, bukan hasil)',
    fBase: '1. Nilai dasar', fGrowth: '2. Pertumbuhan', fMaturity: '3. Kematangan', fSpread: '4. Sebaran rantai',
    fResult: 'Hasil: nilai tersirat', fRecalc: 'Dihitung ulang di halaman ini: ',
    fSame: ' (sama)', fDiffers: ' (berbeda!)',
    fFactor: 'Faktor ', fFromChange: ' dari perubahan 7 hari ', fClampGrowth: ' (dibatasi -40% sampai +80%)',
    fFromAge: ' dari umur ', fCapAge: ' (dibatasi 730 hari)',
    fFromChains: ' dari ', fCapChains: ' rantai (maksimal 4 rantai tambahan)',
    rangeText: 'Peringkat #{r}, dengan kisaran wajar #{lo} sampai #{hi} kalau nilai tersiratnya bergerak 15% ke mana saja.',
    peerDetailNone: 'Tidak ada kelompok sejenis untuk kategori ini, jadi tidak ada angka peluang yang ditampilkan.',
    peerDetail: 'Dari {n} protokol di kategori {c}, {h} sudah punya token, yaitu {p}%. Ini yang terjadi pada protokol sejenis, bukan janji bahwa protokol ini akan meluncurkan token.',
    verdictText: 'Total waktu kerja {h} ({steps} per langkah, dengan dua langkah mingguan diulang selama masa tahan). Nilai tersirat per jam kerja {v} hanya rasio model untuk membandingkan baris, bukan hasil, upah, atau keuntungan.',
    chainsWord: 'rantai',
    factProtocols: ' protokol', factRowsWord: ' baris',
    heldoutMethod: 'Bagi 758 protokol menjadi dua bagian menurut slug (jumlah byte genap/ganjil). Urutkan protokol yang bisa diperingkat di tiap bagian dengan rumus yang sama, ambil 40 teratas tiap bagian, dan hitung berapa protokol watchlist bagian itu yang masuk. Juga korelasi peringkat Spearman antara peringkat bagian dan papan penuh untuk protokol watchlist itu.',
    heldoutNote: 'Ini menguji apakah tingkat token sejenis memprediksi protokol mana yang sudah punya token dalam snapshot ini. Ini BUKAN uji peluncuran di masa depan, karena snapshot tidak punya hasil peluncuran.',
    heldoutLine: '{half}: {p} protokol, {w} watchlist, {f} di antaranya masuk 40 teratas di bagiannya; korelasi peringkat dengan papan penuh {s}.',
    heldoutNoCorr: 'tidak tersedia (peringkat bersama terlalu sedikit)',
    integrityTotal: '{total} protokol di snapshot: {on} ada di papan, {off} tidak ada di papan.',
    integrityNote: '{n} baris di papan memakai label kategori bridge atau staking. Mereka ada di papan karena belum punya token dan lolos aturan peringkat; labelnya ditampilkan di barisnya, bukan disembunyikan.',
    integrityReason: { 'Already has a token': 'Sudah punya token', 'Centralised exchange': 'Bursa terpusat', 'Versioned name (V2, v2 or 2.0)': 'Nama berversi (V2, v2 atau 2.0)', 'Wrapped or staked word': 'Kata wrapped atau staked', 'Exchange prefix': 'Awalan nama bursa', 'Bridge or staking category': 'Kategori bridge atau staking', 'Rankable but below the board cut': 'Bisa diperingkat tapi di bawah batas papan' },
  },
  es: {
    eyebrow: 'Radar de lanzamiento de tokens · Datos congelados, 14 nov 2026',
    tagline: '¿Qué protocolos aún no tienen token y cuánto valdrían aproximadamente si lanzaran uno?',
    step1b: '1. Mira', step1: 'los 10 primeros abajo',
    step2b: '2. Busca y filtra', step2: 'lo que quieras',
    step3b: '3. Haz clic', step3: 'en un protocolo para ver su detalle',
    factSnapshot: 'Instantánea', factSource: 'Fuente', factFloor: 'Mínimo',
    factWatchlist: 'Lista de seguimiento', factRows: 'Filas del tablero',
    warning: 'El valor implícito es un resultado del modelo, no un precio ni una promesa de que existirá un token. No hay rendimiento prometido, fecha de airdrop ni fecha de lanzamiento en esta página.',
    checksSummary: 'Evidencia y confianza — haz clic para ver',
    heldoutTitle: 'Prueba fuera de muestra', integrityTitle: 'Los 758 protocolos están contabilizados',
    evidenceTitle: 'Evidencia de un vistazo', evidenceHeldout: 'Fuera de muestra', evidenceIntegrity: 'Contabilizados', evidencePeer: 'Tasa de tokens de pares', evidenceFarm: 'Valor por hora de trabajo',
    themeDark: 'Oscuro', themeLight: 'Claro', exportCsv: 'Exportar CSV', exportJson: 'Exportar JSON', thVerdict: 'Veredicto',
    verdictConsider: 'Considerar', verdictWatch: 'Observar', verdictSkip: 'Omitir', verdictNote: 'El veredicto es una etiqueta del modelo, no un consejo de inversión.',
    validationTitle: 'Validación — los números detrás de la clasificación', validationNote: 'Dos divisiones fuera de muestra y un factor a la vez, en tablas. No se dibuja ningún gráfico, porque ningún número es inventado.',
    valSplit: 'División', valProtocols: 'Protocolos', valWatchlist: 'Seguimiento', valTop40: 'Entre los 40 primeros', valCorr: 'Correlación', valFactor: 'Factor', valTop10: 'Top 10 conservado',
    dDeposit: 'Prueba un depósito', depositNote: 'El plan usa $50–$250 de capital según el TVL. Mueve el control para ver el mismo protocolo con tu propio depósito.', depositPerDollar: 'Valor implícito por $1 depositado', depositExpected: 'Valor ponderado por pares por $1 depositado',
    dSensitivity: 'Sensibilidad — qué mueve este número', sensChange: 'Cambio', sensImplied: 'Valor implícito', sensTvlUp: 'TVL +10%', sensTvlDown: 'TVL −10%', sensChangeUp: 'Cambio de 7 días +10 puntos', sensChangeDown: 'Cambio de 7 días −10 puntos', sensAgeUp: 'Edad +180 días', sensAgeDown: 'Edad −180 días', sensChainUp: 'Una cadena más', sensChainDown: 'Una cadena menos', sensBase: 'Como está ahora',
    heldout2Title: 'Segunda prueba fuera de muestra (por edad)', heldout2Method: 'Segunda división, por edad: mitad más antigua frente a mitad más reciente, con corte en la edad mediana de los protocolos. La misma prueba de los 40 primeros, en un corte no relacionado con los slugs.',
    factorTitle: 'Cada factor probado por separado', factorLine: '{f}: correlación de posición {s} sin él; {n} de los 10 primeros se mantienen.',
    dExpected: 'Valor ponderado por pares', expectedText: 'Valor implícito × tasa de tokens de pares ({p}% de {n} pares en {c} ya tienen token): {v}. Un número ponderado del modelo, no un pronóstico.',
    stageTitle: 'Top 10', stageHint: 'Haz clic en una tarjeta para ver el detalle, cómo se calcula y su plan de trabajo.',
    boardTitle: 'Lista completa', boardHint: 'Busca, filtra y luego ordena. Todo lo que necesitas está en un solo lugar.',
    searchLabel: 'Buscar', searchPlaceholder: 'Buscar nombre, categoría o cadena…',
    chainLabel: 'Cadena', allChains: 'Todas las cadenas', catLabel: 'Categoría', allCats: 'Todas las categorías',
    growthLabel: 'Crecimiento', growthAll: 'Todo', growthUp: 'Solo subidas', growthDown: 'Solo bajadas',
    tvlLabel: 'TVL mínimo', any: 'Cualquiera', ageLabel: 'Edad mínima',
    age90: '90 días+', age365: '1 año+', age730: '2 años+',
    clearFilters: 'Limpiar filtros', sortLabel: 'Ordenar:',
    sortImplied: 'Valor implícito', sortFarmHour: 'Valor por hora de trabajo', sortTvl: 'TVL',
    sortChange: 'Cambio en 7 días', sortAge: 'Edad', sortName: 'Nombre',
    compareBtn: 'Comparar', compareClear: 'Limpiar',
    thProtocol: 'Protocolo', thCategory: 'Categoría', th7d: '7 días', thAge: 'Edad',
    thChains: 'Cadenas', thImplied: 'Valor implícito', thPerHour: '$/hora de trabajo',
    thScore: 'Puntuación', thRisk: 'Riesgo',
    closeBtn: 'Cerrar', dFormula: 'Cómo se calcula este número', dRange: 'Rango de posición',
    dPeer: 'Probabilidades de protocolos similares', dVerdict: 'Valor por hora de trabajo',
    dRisk: 'Qué vigilar', dFarm: 'Plan de trabajo (6 pasos)',
    footer: 'Datos: instantánea congelada de DefiLlama del 14 nov 2026. Esta página no obtiene datos de internet.',
    noCategory: 'Sin categoría', watchlist: 'Seguimiento', scoreWord: 'Puntuación',
    billion: 'miles de millones', million: 'millones',
    daysWord: 'días', yearsWord: 'años', hoursWord: 'horas', minutesWord: 'min',
    riskSafe: 'Seguro', riskCaution: 'Precaución', riskRisky: 'Arriesgado',
    countShown: 'Se muestran {n} de {total} filas.',
    compareSelected: '{n} seleccionados (máx. 3).',
    compareMax: 'Compara como máximo 3 protocolos a la vez.',
    compareAria: 'Comparar {name}',
    peerNone: 'Sin grupo similar',
    peerText: 'El {p}% de {n} similares en {c} ya tienen token ({h} de {n})',
    rankWord: 'Posición', rangeWord: 'rango',
    growthFactor: 'Factor de crecimiento', maturityFactor: 'Factor de madurez', spreadFactor: 'Factor de distribución',
    perWorkHour: 'por hora de trabajo, durante', modelRatio: '(una proporción del modelo, no un rendimiento)',
    fBase: '1. Valor base', fGrowth: '2. Crecimiento', fMaturity: '3. Madurez', fSpread: '4. Distribución entre cadenas',
    fResult: 'Resultado: valor implícito', fRecalc: 'Recalculado en esta página: ',
    fSame: ' (igual)', fDiffers: ' (¡diferente!)',
    fFactor: 'Factor ', fFromChange: ' por el cambio en 7 días ', fClampGrowth: ' (limitado de -40% a +80%)',
    fFromAge: ' por la edad ', fCapAge: ' (limitada a 730 días)',
    fFromChains: ' por ', fCapChains: ' cadenas (máx. 4 cadenas adicionales)',
    rangeText: 'Posición #{r}, con un rango razonable de #{lo} a #{hi} si su valor implícito se mueve un 15% en cualquier dirección.',
    peerDetailNone: 'No hay grupo similar para esta categoría, así que no se muestra ningún número de probabilidad.',
    peerDetail: 'De {n} protocolos en la categoría {c}, {h} ya tienen token, es decir, el {p}%. Esto es lo que les pasó a protocolos similares, no una promesa de que este lanzará un token.',
    verdictText: 'Tiempo total de trabajo {h} ({steps} por paso, con dos pasos semanales repetidos durante el periodo de tenencia). El valor implícito por hora de trabajo {v} es solo una proporción del modelo para comparar filas, no un rendimiento, salario o beneficio.',
    chainsWord: 'cadenas',
    factProtocols: ' protocolos', factRowsWord: ' filas',
    heldoutMethod: 'Divide los 758 protocolos en dos mitades según el slug (suma de bytes par/impar). Ordena los protocolos clasificables de cada mitad con la misma fórmula, toma los 40 primeros de cada mitad y cuenta cuántos protocolos de la lista de seguimiento de esa mitad están en ella. También la correlación de Spearman entre la clasificación de la mitad y la del tablero completo para esos protocolos.',
    heldoutNote: 'Esto comprueba si las tasas de tokens de pares predicen qué protocolos ya tienen un token en esta instantánea. NO es una prueba de lanzamientos futuros, porque la instantánea no tiene resultados de lanzamiento.',
    heldoutLine: '{half}: {p} protocolos, {w} en seguimiento, {f} de ellos entre los 40 primeros de su mitad; correlación de posición con el tablero completo {s}.',
    heldoutNoCorr: 'no disponible (muy pocas posiciones compartidas)',
    integrityTotal: '{total} protocolos en la instantánea: {on} en el tablero, {off} fuera del tablero.',
    integrityNote: '{n} filas del tablero llevan una etiqueta de categoría bridge o staking. Están en el tablero porque no tienen token y pasan la regla de clasificación; la etiqueta se muestra en la fila, no se oculta.',
    integrityReason: { 'Already has a token': 'Ya tiene token', 'Centralised exchange': 'Exchange centralizado', 'Versioned name (V2, v2 or 2.0)': 'Nombre con versión (V2, v2 o 2.0)', 'Wrapped or staked word': 'Palabra wrapped o staked', 'Exchange prefix': 'Prefijo de exchange', 'Bridge or staking category': 'Categoría bridge o staking', 'Rankable but below the board cut': 'Clasificable pero por debajo del corte del tablero' },
  },
  pt: {
    eyebrow: 'Radar de lançamento de tokens · Dados congelados, 14 nov 2026',
    tagline: 'Quais protocolos ainda não têm token e quanto valeriam aproximadamente se lançassem um?',
    step1b: '1. Veja', step1: 'os 10 primeiros abaixo',
    step2b: '2. Pesquise e filtre', step2: 'o que você quiser',
    step3b: '3. Clique', step3: 'em um protocolo para ver os detalhes',
    factSnapshot: 'Instantâneo', factSource: 'Fonte', factFloor: 'Piso',
    factWatchlist: 'Lista de observação', factRows: 'Linhas do painel',
    warning: 'O valor implícito é um resultado do modelo, não um preço nem uma promessa de que haverá um token. Não há retorno prometido, data de airdrop nem data de lançamento nesta página.',
    checksSummary: 'Evidências e confiança — clique para ver',
    heldoutTitle: 'Teste fora da amostra', integrityTitle: 'Todos os 758 protocolos contabilizados',
    evidenceTitle: 'Evidência em resumo', evidenceHeldout: 'Fora da amostra', evidenceIntegrity: 'Contabilizados', evidencePeer: 'Taxa de tokens de pares', evidenceFarm: 'Valor por hora de trabalho',
    themeDark: 'Escuro', themeLight: 'Claro', exportCsv: 'Exportar CSV', exportJson: 'Exportar JSON', thVerdict: 'Veredito',
    verdictConsider: 'Considerar', verdictWatch: 'Observar', verdictSkip: 'Pular', verdictNote: 'O veredito é um rótulo do modelo, não um conselho de investimento.',
    validationTitle: 'Validação — os números por trás da classificação', validationNote: 'Duas divisões fora da amostra e um fator por vez, em tabelas. Nenhum gráfico é desenhado, porque nenhum número é inventado.',
    valSplit: 'Divisão', valProtocols: 'Protocolos', valWatchlist: 'Observação', valTop40: 'Entre os 40 primeiros', valCorr: 'Correlação', valFactor: 'Fator', valTop10: 'Top 10 mantido',
    dDeposit: 'Teste um depósito', depositNote: 'O plano usa $50–$250 de capital conforme o TVL. Mova o controle para ver o mesmo protocolo com o seu próprio depósito.', depositPerDollar: 'Valor implícito por $1 depositado', depositExpected: 'Valor ponderado por pares por $1 depositado',
    dSensitivity: 'Sensibilidade — o que move este número', sensChange: 'Mudança', sensImplied: 'Valor implícito', sensTvlUp: 'TVL +10%', sensTvlDown: 'TVL −10%', sensChangeUp: 'Mudança de 7 dias +10 pontos', sensChangeDown: 'Mudança de 7 dias −10 pontos', sensAgeUp: 'Idade +180 dias', sensAgeDown: 'Idade −180 dias', sensChainUp: 'Mais uma cadeia', sensChainDown: 'Uma cadeia a menos', sensBase: 'Como está agora',
    heldout2Title: 'Segundo teste fora da amostra (por idade)', heldout2Method: 'Segunda divisão, por idade: metade mais antiga vs. metade mais recente, com corte na idade mediana dos protocolos. O mesmo teste dos 40 primeiros, num corte sem relação com os slugs.',
    factorTitle: 'Cada fator testado separadamente', factorLine: '{f}: correlação de posição {s} sem ele; {n} dos 10 primeiros permanecem.',
    dExpected: 'Valor ponderado por pares', expectedText: 'Valor implícito × taxa de tokens de pares ({p}% de {n} pares em {c} já têm token): {v}. Um número ponderado do modelo, não uma previsão.',
    stageTitle: 'Top 10', stageHint: 'Clique em um cartão para ver os detalhes, como é calculado e seu plano de trabalho.',
    boardTitle: 'Lista completa', boardHint: 'Pesquise, filtre e depois ordene. Tudo o que você precisa está em um só lugar.',
    searchLabel: 'Pesquisar', searchPlaceholder: 'Pesquisar nome, categoria ou cadeia…',
    chainLabel: 'Cadeia', allChains: 'Todas as cadeias', catLabel: 'Categoria', allCats: 'Todas as categorias',
    growthLabel: 'Crescimento', growthAll: 'Todos', growthUp: 'Somente altas', growthDown: 'Somente quedas',
    tvlLabel: 'TVL mínimo', any: 'Qualquer', ageLabel: 'Idade mínima',
    age90: '90 dias+', age365: '1 ano+', age730: '2 anos+',
    clearFilters: 'Limpar filtros', sortLabel: 'Ordenar:',
    sortImplied: 'Valor implícito', sortFarmHour: 'Valor por hora de trabalho', sortTvl: 'TVL',
    sortChange: 'Variação em 7 dias', sortAge: 'Idade', sortName: 'Nome',
    compareBtn: 'Comparar', compareClear: 'Limpar',
    thProtocol: 'Protocolo', thCategory: 'Categoria', th7d: '7 dias', thAge: 'Idade',
    thChains: 'Cadeias', thImplied: 'Valor implícito', thPerHour: '$/hora de trabalho',
    thScore: 'Pontuação', thRisk: 'Risco',
    closeBtn: 'Fechar', dFormula: 'Como este número é calculado', dRange: 'Faixa de posição',
    dPeer: 'Chances de protocolos semelhantes', dVerdict: 'Valor por hora de trabalho',
    dRisk: 'O que observar', dFarm: 'Plano de trabalho (6 passos)',
    footer: 'Dados: instantâneo congelado da DefiLlama de 14 nov 2026. Esta página não busca dados na internet.',
    noCategory: 'Sem categoria', watchlist: 'Observação', scoreWord: 'Pontuação',
    billion: 'bilhões', million: 'milhões',
    daysWord: 'dias', yearsWord: 'anos', hoursWord: 'horas', minutesWord: 'min',
    riskSafe: 'Seguro', riskCaution: 'Atenção', riskRisky: 'Arriscado',
    countShown: '{n} de {total} linhas exibidas.',
    compareSelected: '{n} selecionados (máx. 3).',
    compareMax: 'Compare no máximo 3 protocolos por vez.',
    compareAria: 'Comparar {name}',
    peerNone: 'Sem grupo semelhante',
    peerText: '{p}% de {n} semelhantes em {c} já têm token ({h} de {n})',
    rankWord: 'Posição', rangeWord: 'faixa',
    growthFactor: 'Fator de crescimento', maturityFactor: 'Fator de maturidade', spreadFactor: 'Fator de distribuição',
    perWorkHour: 'por hora de trabalho, durante', modelRatio: '(uma proporção do modelo, não um retorno)',
    fBase: '1. Valor base', fGrowth: '2. Crescimento', fMaturity: '3. Maturidade', fSpread: '4. Distribuição entre cadeias',
    fResult: 'Resultado: valor implícito', fRecalc: 'Recalculado nesta página: ',
    fSame: ' (igual)', fDiffers: ' (diferente!)',
    fFactor: 'Fator ', fFromChange: ' pela variação em 7 dias ', fClampGrowth: ' (limitada de -40% a +80%)',
    fFromAge: ' pela idade ', fCapAge: ' (limitada a 730 dias)',
    fFromChains: ' por ', fCapChains: ' cadeias (máx. 4 cadeias extras)',
    rangeText: 'Posição #{r}, com uma faixa razoável de #{lo} a #{hi} se o valor implícito variar 15% para qualquer lado.',
    peerDetailNone: 'Não há grupo semelhante para esta categoria, então nenhum número de chance é exibido.',
    peerDetail: 'De {n} protocolos na categoria {c}, {h} já têm token, ou seja, {p}%. Isso é o que aconteceu com protocolos semelhantes, não uma promessa de que este lançará um token.',
    verdictText: 'Tempo total de trabalho {h} ({steps} por passo, com dois passos semanais repetidos durante o período de detenção). O valor implícito por hora de trabalho {v} é apenas uma proporção do modelo para comparar linhas, não um retorno, salário ou lucro.',
    chainsWord: 'cadeias',
    factProtocols: ' protocolos', factRowsWord: ' linhas',
    heldoutMethod: 'Divide os 758 protocolos em duas metades pelo slug (soma de bytes par/ímpar). Ordena os protocolos classificáveis de cada metade com a mesma fórmula, pega os 40 primeiros de cada metade e conta quantos protocolos da lista de observação dessa metade estão neles. Também a correlação de Spearman entre a classificação da metade e a do painel completo para esses protocolos.',
    heldoutNote: 'Isto testa se as taxas de tokens de pares preveem quais protocolos já têm um token neste instantâneo. NÃO é um teste de lançamentos futuros, porque o instantâneo não tem resultados de lançamento.',
    heldoutLine: '{half}: {p} protocolos, {w} em observação, {f} deles entre os 40 primeiros da sua metade; correlação de posição com o painel completo {s}.',
    heldoutNoCorr: 'não disponível (poucas posições compartilhadas)',
    integrityTotal: '{total} protocolos no instantâneo: {on} no painel, {off} fora do painel.',
    integrityNote: '{n} linhas do painel trazem um rótulo de categoria bridge ou staking. Elas estão no painel porque não têm token e passam na regra de classificação; o rótulo é mostrado na linha, não escondido.',
    integrityReason: { 'Already has a token': 'Já tem token', 'Centralised exchange': 'Exchange centralizada', 'Versioned name (V2, v2 or 2.0)': 'Nome com versão (V2, v2 ou 2.0)', 'Wrapped or staked word': 'Palavra wrapped ou staked', 'Exchange prefix': 'Prefixo de exchange', 'Bridge or staking category': 'Categoria bridge ou staking', 'Rankable but below the board cut': 'Classificável, mas abaixo do corte do painel' },
  },
  zh: {
    eyebrow: '代币发行雷达 · 2026年11月14日冻结数据',
    tagline: '哪些协议还没有代币？如果发行代币，大概值多少钱？',
    step1b: '1. 查看', step1: '下方的 Top 10',
    step2b: '2. 搜索筛选', step2: '找到你想要的',
    step3b: '3. 点击', step3: '某个协议查看详情',
    factSnapshot: '快照', factSource: '来源', factFloor: '下限',
    factWatchlist: '关注列表', factRows: '榜单行数',
    warning: '隐含价值是模型计算结果，不是价格，也不承诺一定会发行代币。本页没有任何收益承诺、空投日期或发行日期。',
    checksSummary: '证据与可信度 — 点击查看',
    heldoutTitle: '留出法测试', integrityTitle: '758 个协议全部有据可查',
    evidenceTitle: '证据一览', evidenceHeldout: '留出法', evidenceIntegrity: '有据可查', evidencePeer: '同类代币率', evidenceFarm: '每小时工作价值',
    themeDark: '深色', themeLight: '浅色', exportCsv: '导出 CSV', exportJson: '导出 JSON', thVerdict: '结论',
    verdictConsider: '值得考虑', verdictWatch: '观望', verdictSkip: '跳过', verdictNote: '结论只是模型标签，不是投资建议。',
    validationTitle: '验证——排名背后的数字', validationNote: '两次留出法划分和逐项因子检验，以表格呈现。不绘制图表，因为没有任何数字是编造的。',
    valSplit: '划分', valProtocols: '协议', valWatchlist: '关注', valTop40: '进入前 40', valCorr: '相关系数', valFactor: '因子', valTop10: '前 10 保留',
    dDeposit: '试一试存款金额', depositNote: '工作计划按 TVL 使用 50–250 美元资金。移动滑块，查看同一协议在你自己的存款下是什么样子。', depositPerDollar: '每存入 1 美元的隐含价值', depositExpected: '每存入 1 美元的同类加权价值',
    dSensitivity: '敏感性——什么在影响这个数字', sensChange: '变化', sensImplied: '隐含价值', sensTvlUp: 'TVL +10%', sensTvlDown: 'TVL −10%', sensChangeUp: '7 日变化 +10 个百分点', sensChangeDown: '7 日变化 −10 个百分点', sensAgeUp: '年龄 +180 天', sensAgeDown: '年龄 −180 天', sensChainUp: '多一条链', sensChainDown: '少一条链', sensBase: '现状',
    heldout2Title: '第二次留出法测试（按年龄）', heldout2Method: '第二次划分，按年龄：较老的一半与较新的一半，以快照协议的年龄中位数为界。与第一次划分相同的 40 强测试，切分方式与 slug 无关。',
    factorTitle: '逐项检验每个因子', factorLine: '{f}：去掉后排名相关系数 {s}；前 10 名中有 {n} 名保持不变。',
    dExpected: '同类加权价值', expectedText: '隐含价值 × 同类代币率（{c} 类中 {n} 个同类已有 {p}% 拥有代币）：{v}。这是加权模型数字，不是预测。',
    stageTitle: 'Top 10', stageHint: '点击卡片查看详情、计算方式和工作计划。',
    boardTitle: '完整列表', boardHint: '搜索、筛选，然后排序。你需要的一切都在这里。',
    searchLabel: '搜索', searchPlaceholder: '搜索名称、类别或链…',
    chainLabel: '链', allChains: '全部链', catLabel: '类别', allCats: '全部类别',
    growthLabel: '涨跌', growthAll: '全部', growthUp: '仅上涨', growthDown: '仅下跌',
    tvlLabel: '最低 TVL', any: '不限', ageLabel: '最短年龄',
    age90: '90天以上', age365: '1年以上', age730: '2年以上',
    clearFilters: '清除筛选', sortLabel: '排序：',
    sortImplied: '隐含价值', sortFarmHour: '每小时工作价值', sortTvl: 'TVL',
    sortChange: '7日变化', sortAge: '年龄', sortName: '名称',
    compareBtn: '对比', compareClear: '清除',
    thProtocol: '协议', thCategory: '类别', th7d: '7日', thAge: '年龄',
    thChains: '链数', thImplied: '隐含价值', thPerHour: '美元/工作小时',
    thScore: '分数', thRisk: '风险',
    closeBtn: '关闭', dFormula: '这个数字是怎么算出来的', dRange: '排名区间',
    dPeer: '同类协议的概率', dVerdict: '每小时工作价值',
    dRisk: '需要注意什么', dFarm: '工作计划（6步）',
    footer: '数据：2026年11月14日冻结的 DefiLlama 快照。本页不从互联网获取数据。',
    noCategory: '无类别', watchlist: '关注', scoreWord: '分数',
    billion: '亿', million: '万',
    daysWord: '天', yearsWord: '年', hoursWord: '小时', minutesWord: '分钟',
    riskSafe: '安全', riskCaution: '注意', riskRisky: '高风险',
    countShown: '共 {total} 行，显示 {n} 行。',
    compareSelected: '已选 {n} 个（最多 3 个）。',
    compareMax: '一次最多对比 3 个协议。',
    compareAria: '对比 {name}',
    peerNone: '没有同类组',
    peerText: '{c} 类 {n} 个同类协议中已有 {p}% 发行代币（{h}/{n}）',
    rankWord: '排名', rangeWord: '区间',
    growthFactor: '增长系数', maturityFactor: '成熟度系数', spreadFactor: '分布系数',
    perWorkHour: '每小时，持续', modelRatio: '（模型比值，不是收益）',
    fBase: '1. 基础价值', fGrowth: '2. 增长', fMaturity: '3. 成熟度', fSpread: '4. 跨链分布',
    fResult: '结果：隐含价值', fRecalc: '本页重新计算：',
    fSame: '（相同）', fDiffers: '（不同！）',
    fFactor: '系数 ', fFromChange: '，来自7日变化 ', fClampGrowth: '（限制在 -40% 至 +80%）',
    fFromAge: '，来自年龄 ', fCapAge: '（上限 730 天）',
    fFromChains: '，来自 ', fCapChains: ' 条链（最多 4 条额外链）',
    rangeText: '排名第 {r} 名，若隐含价值上下浮动 15%，合理区间为第 {lo} 至第 {hi} 名。',
    peerDetailNone: '该类别没有同类组，因此不显示概率数字。',
    peerDetail: '在 {c} 类别的 {n} 个协议中，{h} 个已有代币，即 {p}%。这是同类协议的实际情况，并不承诺该协议一定会发行代币。',
    verdictText: '总工作时间 {h}（每步 {steps}，持有期内每周两步重复进行）。每小时工作隐含价值 {v} 仅为用于比较各行的模型比值，不是收益、工资或利润。',
    chainsWord: '条链',
    factProtocols: ' 个协议', factRowsWord: ' 行',
    heldoutMethod: '按 slug 将 758 个协议分成两半（字节和为偶数/奇数）。用同一公式对每半中可排名的协议排序，取每半前 40 名，统计该半关注列表协议中有多少进入其中。同时计算该半排名与完整榜单排名之间、针对这些关注列表协议的 Spearman 相关系数。',
    heldoutNote: '这检验同类代币率能否预测快照中哪些协议已有代币。这不是对未来发行的检验，因为快照没有发行结果。',
    heldoutLine: '{half}：{p} 个协议，{w} 个关注，其中 {f} 个进入该半前 40 名；与完整榜单的排名相关系数 {s}。',
    heldoutNoCorr: '不可用（共有排名太少）',
    integrityTotal: '快照共有 {total} 个协议：{on} 个在榜单上，{off} 个不在榜单上。',
    integrityNote: '榜单上有 {n} 行带有桥或质押类别标签。它们在榜单上是因为尚未发行代币且符合排名规则；标签显示在行中，不会隐藏。',
    integrityReason: { 'Already has a token': '已有代币', 'Centralised exchange': '中心化交易所', 'Versioned name (V2, v2 or 2.0)': '带版本号的名称（V2、v2 或 2.0）', 'Wrapped or staked word': '含 wrapped 或 staked 一词', 'Exchange prefix': '交易所前缀', 'Bridge or staking category': '桥或质押类别', 'Rankable but below the board cut': '可排名但低于榜单截断线' },
  },
  ar: {
    eyebrow: 'رادار إطلاق الرموز · بيانات مجمّدة، 14 تشرين الثاني 2026',
    tagline: 'ما البروتوكولات التي لا تملك رمزًا بعد، وكم ستكون قيمتها تقريبًا إذا أطلقت رمزًا؟',
    step1b: '1. شاهد', step1: 'أفضل 10 أدناه',
    step2b: '2. ابحث وصفِّ', step2: 'عما تريد',
    step3b: '3. انقر', step3: 'على بروتوكول لعرض تفاصيله',
    factSnapshot: 'لقطة', factSource: 'المصدر', factFloor: 'الحد الأدنى',
    factWatchlist: 'قائمة المراقبة', factRows: 'صفوف اللوحة',
    warning: 'القيمة الضمنية نتيجة نموذج، وليست سعرًا ولا وعدًا بوجود رمز. لا يوجد عائد موعود أو تاريخ إسقاط جوي أو تاريخ إطلاق في هذه الصفحة.',
    checksSummary: 'الأدلة والثقة — انقر للعرض',
    heldoutTitle: 'اختبار خارج العينة', integrityTitle: 'تمت محاسبة جميع البروتوكولات الـ 758',
    evidenceTitle: 'الأدلة باختصار', evidenceHeldout: 'خارج العينة', evidenceIntegrity: 'تمت المحاسبة', evidencePeer: 'معدل رموز الأقران', evidenceFarm: 'القيمة لكل ساعة عمل',
    themeDark: 'داكن', themeLight: 'فاتح', exportCsv: 'تصدير CSV', exportJson: 'تصدير JSON', thVerdict: 'الحكم',
    verdictConsider: 'يُؤخذ بعين الاعتبار', verdictWatch: 'راقب', verdictSkip: 'تخطَّ', verdictNote: 'الحكم تسمية نموذج، وليس نصيحة استثمارية.',
    validationTitle: 'التحقق — الأرقام وراء الترتيب', validationNote: 'تقسيمان خارج العينة وعامل واحد في كل مرة، معروضة كجداول. لا يُرسم أي مخطط، لأنه لا يوجد رقم مخترع.',
    valSplit: 'التقسيم', valProtocols: 'البروتوكولات', valWatchlist: 'المتابعة', valTop40: 'ضمن أفضل 40', valCorr: 'الارتباط', valFactor: 'العامل', valTop10: 'أفضل 10 المحتفَظ بها',
    dDeposit: 'جرّب مبلغ إيداع', depositNote: 'تستخدم خطة العمل رأس مال 50–250 دولارًا حسب TVL. حرّك المؤشر لرؤية البروتوكول نفسه بإيداعك الخاص.', depositPerDollar: 'القيمة الضمنية لكل دولار مودَع', depositExpected: 'القيمة المرجحة بالأقران لكل دولار مودَع',
    dSensitivity: 'الحساسية — ما الذي يحرّك هذا الرقم', sensChange: 'التغيير', sensImplied: 'القيمة الضمنية', sensTvlUp: 'TVL +10%', sensTvlDown: 'TVL −10%', sensChangeUp: 'تغيّر 7 أيام +10 نقاط', sensChangeDown: 'تغيّر 7 أيام −10 نقاط', sensAgeUp: 'العمر +180 يومًا', sensAgeDown: 'العمر −180 يومًا', sensChainUp: 'سلسلة إضافية واحدة', sensChainDown: 'سلسلة أقل واحدة', sensBase: 'كما هو الآن',
    heldout2Title: 'الاختبار الثاني خارج العينة (حسب العمر)', heldout2Method: 'التقسيم الثاني، حسب العمر: النصف الأقدم مقابل النصف الأحدث، بحد العمر الوسيط لبروتوكولات اللقطة. نفس اختبار أفضل 40 كما في التقسيم الأول، بتقسيم لا علاقة له بالـ slug.',
    factorTitle: 'اختبار كل عامل على حدة', factorLine: '{f}: معامل ارتباط الترتيب {s} بدونه؛ {n} من أفضل 10 يبقون في أفضل 10.',
    dExpected: 'القيمة المرجحة بالأقران', expectedText: 'القيمة الضمنية × معدل رموز الأقران ({p}% من {n} من الأقران في {c} لديهم رمز بالفعل): {v}. رقم نموذج مرجح، وليس توقعًا.',
    stageTitle: 'أفضل 10', stageHint: 'انقر على بطاقة لعرض التفاصيل وطريقة الحساب وخطة العمل.',
    boardTitle: 'القائمة الكاملة', boardHint: 'ابحث وصفِّ ثم رتّب. كل ما تحتاجه في مكان واحد.',
    searchLabel: 'بحث', searchPlaceholder: 'ابحث عن اسم أو فئة أو سلسلة…',
    chainLabel: 'السلسلة', allChains: 'كل السلاسل', catLabel: 'الفئة', allCats: 'كل الفئات',
    growthLabel: 'النمو', growthAll: 'الكل', growthUp: 'الصعود فقط', growthDown: 'الهبوط فقط',
    tvlLabel: 'الحد الأدنى للقيمة المقفلة', any: 'أي', ageLabel: 'الحد الأدنى للعمر',
    age90: '90 يومًا+', age365: 'سنة واحدة+', age730: 'سنتان+',
    clearFilters: 'مسح عوامل التصفية', sortLabel: 'ترتيب:',
    sortImplied: 'القيمة الضمنية', sortFarmHour: 'القيمة لكل ساعة عمل', sortTvl: 'القيمة المقفلة',
    sortChange: 'تغير 7 أيام', sortAge: 'العمر', sortName: 'الاسم',
    compareBtn: 'قارن', compareClear: 'مسح',
    thProtocol: 'البروتوكول', thCategory: 'الفئة', th7d: '7 أيام', thAge: 'العمر',
    thChains: 'السلاسل', thImplied: 'القيمة الضمنية', thPerHour: '$/ساعة عمل',
    thScore: 'النقاط', thRisk: 'المخاطر',
    closeBtn: 'إغلاق', dFormula: 'كيف يُحسب هذا الرقم', dRange: 'نطاق الترتيب',
    dPeer: 'الاحتمالات من بروتوكولات مشابهة', dVerdict: 'القيمة لكل ساعة عمل',
    dRisk: 'ما الذي يجب الانتباه إليه', dFarm: 'خطة العمل (6 خطوات)',
    footer: 'البيانات: لقطة DefiLlama المجمّدة من 14 تشرين الثاني 2026. هذه الصفحة لا تجلب أي بيانات من الإنترنت.',
    noCategory: 'بلا فئة', watchlist: 'مراقبة', scoreWord: 'النقاط',
    billion: 'مليار', million: 'مليون',
    daysWord: 'يوم', yearsWord: 'سنة', hoursWord: 'ساعات', minutesWord: 'دقيقة',
    riskSafe: 'آمن', riskCaution: 'انتبه', riskRisky: 'محفوف بالمخاطر',
    countShown: 'يُعرض {n} من {total} صفًا.',
    compareSelected: 'تم اختيار {n} (بحد أقصى 3).',
    compareMax: 'قارن 3 بروتوكولات كحد أقصى في المرة الواحدة.',
    compareAria: 'قارن {name}',
    peerNone: 'لا توجد مجموعة مشابهة',
    peerText: '{p}% من {n} مشابهًا في {c} يملكون رمزًا بالفعل ({h} من {n})',
    rankWord: 'الترتيب', rangeWord: 'النطاق',
    growthFactor: 'معامل النمو', maturityFactor: 'معامل النضج', spreadFactor: 'معامل التوزع',
    perWorkHour: 'لكل ساعة عمل، على مدى', modelRatio: '(نسبة نموذج، وليست عائدًا)',
    fBase: '1. القيمة الأساسية', fGrowth: '2. النمو', fMaturity: '3. النضج', fSpread: '4. التوزع عبر السلاسل',
    fResult: 'النتيجة: القيمة الضمنية', fRecalc: 'أُعيد حسابها في هذه الصفحة: ',
    fSame: ' (مطابقة)', fDiffers: ' (مختلفة!)',
    fFactor: 'المعامل ', fFromChange: ' من تغير 7 أيام ', fClampGrowth: ' (مقيّد بين -40% و +80%)',
    fFromAge: ' من العمر ', fCapAge: ' (بحد أقصى 730 يومًا)',
    fFromChains: ' من ', fCapChains: ' سلسلة (بحد أقصى 4 سلاسل إضافية)',
    rangeText: 'الترتيب #{r}، بنطاق معقول من #{lo} إلى #{hi} إذا تحركت قيمته الضمنية 15% في أي اتجاه.',
    peerDetailNone: 'لا توجد مجموعة مشابهة لهذه الفئة، لذا لا يُعرض أي رقم احتمال.',
    peerDetail: 'من {n} بروتوكولًا في فئة {c}، يملك {h} رمزًا بالفعل، أي {p}%. هذا ما حدث للبروتوكولات المشابهة، وليس وعدًا بأن هذا البروتوكول سيطلق رمزًا.',
    verdictText: 'إجمالي وقت العمل {h} ({steps} لكل خطوة، مع تكرار خطوتين أسبوعيتين خلال فترة الاحتفاظ). القيمة الضمنية لكل ساعة عمل {v} هي مجرد نسبة نموذج لمقارنة الصفوف، وليست عائدًا أو أجرًا أو ربحًا.',
    chainsWord: 'سلسلة',
    factProtocols: ' بروتوكولًا', factRowsWord: ' صفًا',
    heldoutMethod: 'قسّم البروتوكولات الـ 758 إلى نصفين حسب الـ slug (مجموع بايتات زوجي/فردي). رتّب البروتوكولات القابلة للتصنيف في كل نصف بالصيغة نفسها، وخذ أفضل 40 في كل نصف، واحسب كم بروتوكولًا من قائمة مراقبة ذلك النصف موجود فيها. وأيضًا معامل ارتباط سبيرمان بين ترتيب النصف وترتيب اللوحة الكاملة لتلك البروتوكولات.',
    heldoutNote: 'هذا يختبر ما إذا كانت معدلات رموز الأقران تتنبأ بأي البروتوكولات لديها رمز بالفعل في هذه اللقطة. وليس اختبارًا للإطلاقات المستقبلية، لأن اللقطة لا تحتوي على نتائج إطلاق.',
    heldoutLine: '{half}: {p} بروتوكولًا، {w} في المراقبة، {f} منها ضمن أفضل 40 في نصفها؛ ارتباط الترتيب مع اللوحة الكاملة {s}.',
    heldoutNoCorr: 'غير متوفر (رتب مشتركة قليلة جدًا)',
    integrityTotal: '{total} بروتوكولًا في اللقطة: {on} على اللوحة، و{off} خارج اللوحة.',
    integrityNote: 'تحمل {n} صفًا على اللوحة تسمية فئة جسر أو تخزين. وهي على اللوحة لأنها لا تملك رمزًا وتجتاز قاعدة التصنيف؛ وتظهر التسمية في الصف ولا تُخفى.',
    integrityReason: { 'Already has a token': 'يملك رمزًا بالفعل', 'Centralised exchange': 'منصة مركزية', 'Versioned name (V2, v2 or 2.0)': 'اسم بإصدار (V2 أو v2 أو 2.0)', 'Wrapped or staked word': 'كلمة wrapped أو staked', 'Exchange prefix': 'بادئة منصة', 'Bridge or staking category': 'فئة جسر أو تخزين', 'Rankable but below the board cut': 'قابل للتصنيف لكنه دون حد اللوحة' },
  },
};

// Language: ?lang=xx in the URL wins, then the saved choice, else EN.
function initialLang() {
  try {
    const q = new URLSearchParams(location.search).get('lang');
    if (LANGS.includes(q)) return q;
    const saved = localStorage.getItem('pre-radar-lang');
    if (LANGS.includes(saved)) return saved;
  } catch (e) { /* storage or URL unavailable: fall through to EN */ }
  return 'en';
}
let lang = initialLang();
function t(key, vars) {
  const dict = I18N[lang] || I18N.en;
  let s = dict[key] !== undefined ? dict[key] : (I18N.en[key] !== undefined ? I18N.en[key] : key);
  if (vars) {
    for (const k of Object.keys(vars)) s = String(s).split('{' + k + '}').join(String(vars[k]));
  }
  return s;
}
const locale = () => ({ en: 'en-US', id: 'id-ID', es: 'es-ES', pt: 'pt-BR', zh: 'zh-CN', ar: 'ar' }[lang] || 'en-US');

const $ = (id) => document.getElementById(id);
const money = (n) => '$' + Math.round(n).toLocaleString('en-US');
// Short, readable money; the exact value stays in the title/tooltip.
// zh uses 亿 (100M) / 万 (10k) instead of Billion/Million words.
const shortMoney = (n) => {
  const v = Math.round(n);
  if (lang === 'zh') {
    if (v >= 100000000) return '$' + (v / 100000000).toLocaleString('zh-CN', { maximumFractionDigits: 2 }) + '亿';
    if (v >= 10000) return '$' + (v / 10000).toLocaleString('zh-CN', { maximumFractionDigits: 2 }) + '万';
    return '$' + v.toLocaleString('zh-CN');
  }
  if (v >= 1000000000) return '$' + (v / 1000000000).toLocaleString(locale(), { maximumFractionDigits: 2 }) + ' ' + t('billion');
  if (v >= 1000000) return '$' + (v / 1000000).toLocaleString(locale(), { maximumFractionDigits: 2 }) + ' ' + t('million');
  return '$' + v.toLocaleString(locale());
};
const pct = (n) => (n === null ? '—' : (n > 0 ? '+' : '') + n.toFixed(2) + '%');
const ageText = (d) => (d >= 365 ? (d / 365).toLocaleString(locale(), { maximumFractionDigits: 1 }) + ' ' + t('yearsWord') : d + ' ' + t('daysWord'));
const fmtHours = (h) => (h >= 1 ? h.toLocaleString(locale(), { maximumFractionDigits: 2 }) + ' ' + t('hoursWord') : Math.round(h * 60) + ' ' + t('minutesWord'));

function impliedCheck(row) {
  const change = row.change_7d === null ? 0 : row.change_7d;
  const clamped = Math.max(-40, Math.min(80, change));
  // The model rounds each factor to 2 decimals before multiplying,
  // so this check rounds the same way.
  const growth = Math.round((1 + (clamped / 100) * 0.4) * 100) / 100;
  const maturity =
    Math.round((0.5 + (Math.min(row.age_days, 730) / 730) * 0.5) * 100) / 100;
  const extra = Math.min(Math.max(row.chain_count - 1, 0), 4);
  const spread = Math.round((1 + 0.02 * extra) * 100) / 100;
  return Math.max(1, Math.round(row.tvl_usd * 0.2 * growth * maturity * spread));
}

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fillFacts() {
  $('fact-asof').textContent = meta.as_of;
  $('fact-watch').textContent = meta.watchlist_count + t('factProtocols');
  $('fact-rows').textContent = meta.rows + t('factRowsWord');
  const held = meta.held_out;
  // The held-out method/note sentences live in the dictionary;
  // the data file carries the same English text, but the UI shows
  // the translated version so the panel reads in the chosen language.
  $('heldout-method').textContent = t('heldoutMethod');
  $('heldout-results').innerHTML = held.halves
    .map((h) => {
      const corr = h.spearman_full_vs_half === null ? t('heldoutNoCorr') : h.spearman_full_vs_half;
      const halfName = h.half === 'even slugs' ? 'even' : h.half === 'odd slugs' ? 'odd' : h.half;
      return '<li>' + esc(t('heldoutLine', { half: halfName, p: h.protocols, w: h.watchlist, f: h.top40_watchlist_found, s: corr })) + '</li>';
    })
    .join('');
  $('heldout-note').textContent = t('heldoutNote');
  // Second split (by age) and leave-one-factor-out, rendered the
  // same way as the first split so every test is visible.
  $('heldout2-method').textContent = t('heldout2Method');
  $('heldout2-results').innerHTML = (held.second_halves || [])
    .map((h) => {
      const corr = h.spearman_full_vs_half === null ? t('heldoutNoCorr') : h.spearman_full_vs_half;
      const halfName = h.half.startsWith('older half') ? 'older' : h.half.startsWith('newer half') ? 'newer' : h.half;
      return '<li>' + esc(t('heldoutLine', { half: halfName, p: h.protocols, w: h.watchlist, f: h.top40_watchlist_found, s: corr })) + '</li>';
    })
    .join('');
  $('factor-results').innerHTML = (held.factor_tests || [])
    .map((ft) => {
      const fname = ft.factor === 'growth' ? t('growthFactor') : ft.factor === 'maturity' ? t('maturityFactor') : t('spreadFactor');
      const corr = ft.spearman_full_vs_without === null ? t('heldoutNoCorr') : ft.spearman_full_vs_without;
      return '<li>' + esc(t('factorLine', { f: fname, s: corr, n: ft.top10_overlap })) + '</li>';
    })
    .join('');
  // Evidence strip on the cover: the headline numbers up front.
  const found1 = held.halves.reduce((s, h) => s + h.top40_watchlist_found, 0);
  const watch1 = held.halves.reduce((s, h) => s + h.watchlist, 0);
  const found2 = (held.second_halves || []).reduce((s, h) => s + h.top40_watchlist_found, 0);
  const watch2 = (held.second_halves || []).reduce((s, h) => s + h.watchlist, 0);
  $('ev-heldout').textContent = found1 + '/' + watch1 + ' · ' + found2 + '/' + watch2;
  $('ev-integrity').textContent = meta.integrity.total_protocols + ' = ' + meta.integrity.board_rows + ' + ' + (meta.integrity.total_protocols - meta.integrity.board_rows);
  const rates = rows.map((r) => r.peer_token_rate).filter((v) => v !== null);
  const lo = Math.min.apply(null, rates);
  const hi = Math.max.apply(null, rates);
  $('ev-peer').textContent = Math.round(lo * 100) + '%–' + Math.round(hi * 100) + '%';
  const perHour = rows.map((r) => r.implied_per_farm_hour_usd);
  $('ev-farm').textContent = shortMoney(Math.min.apply(null, perHour)) + '–' + shortMoney(Math.max.apply(null, perHour));
  // Dedicated validation view: the same held-out numbers as tables.
  const halfRows = (list) => (list || [])
    .map((h) => {
      const corr = h.spearman_full_vs_half === null ? t('heldoutNoCorr') : h.spearman_full_vs_half;
      const name = h.half === 'even slugs' ? 'even' : h.half === 'odd slugs' ? 'odd' : h.half;
      return '<tr><td>' + esc(name) + '</td><td class="num">' + h.protocols + '</td><td class="num">' + h.watchlist + '</td><td class="num">' + h.top40_watchlist_found + '</td><td class="num">' + corr + '</td></tr>';
    })
    .join('');
  const split1 = document.querySelector('#val-split1 tbody');
  if (split1) split1.innerHTML = halfRows(held.halves);
  const split2 = document.querySelector('#val-split2 tbody');
  if (split2) split2.innerHTML = halfRows(held.second_halves);
  const factors = document.querySelector('#val-factors tbody');
  if (factors) {
    factors.innerHTML = (held.factor_tests || [])
      .map((ft) => {
        const fname = ft.factor === 'growth' ? t('growthFactor') : ft.factor === 'maturity' ? t('maturityFactor') : t('spreadFactor');
        const corr = ft.spearman_full_vs_without === null ? t('heldoutNoCorr') : ft.spearman_full_vs_without;
        return '<tr><td>' + esc(fname) + '</td><td class="num">' + corr + '</td><td class="num">' + ft.top10_overlap + ' / 10</td></tr>';
      })
      .join('');
  }
  const valNote = $('val-note');
  if (valNote) valNote.textContent = t('heldoutNote');
  // Token-odds proxy: peer token rates from one half scored on
  // the other half, against current token status in the snapshot.
  // The method text comes from the board data, in plain words,
  // and the note says plainly it is not a test of future launches.
  const odds = held.token_odds;
  const oddsTable = document.querySelector('#val-tokenodds tbody');
  if (oddsTable && odds) {
    oddsTable.innerHTML = (odds.directions || [])
      .map((d) => '<tr><td>' + esc(d.train_half) + '</td><td>' + esc(d.test_half) + '</td><td class="num">' + d.test_protocols + '</td><td class="num">' + d.test_with_token + '</td><td class="num">' + (d.auc === null ? t('heldoutNoCorr') : d.auc) + '</td><td class="num">' + (d.brier === null ? t('heldoutNoCorr') : d.brier) + '</td></tr>')
      .join('') +
      '<tr><td colspan="4"><strong>Mean</strong></td><td class="num"><strong>' + (odds.mean_auc === null ? t('heldoutNoCorr') : odds.mean_auc) + '</strong></td><td class="num"><strong>' + (odds.mean_brier === null ? t('heldoutNoCorr') : odds.mean_brier) + '</strong></td></tr>';
  }
  const oddsNote = $('val-tokenodds-note');
  if (oddsNote && odds) oddsNote.textContent = odds.method;
  const evOdds = $('ev-tokenodds');
  if (evOdds && odds) {
    evOdds.textContent = 'AUC ' + (odds.mean_auc === null ? '—' : odds.mean_auc) + ' · Brier ' + (odds.mean_brier === null ? '—' : odds.mean_brier);
  }
  const integ = meta.integrity;
  $('integrity-total').textContent = t('integrityTotal', { total: integ.total_protocols, on: integ.board_rows, off: integ.total_protocols - integ.board_rows });
  $('integrity-list').innerHTML = integ.not_on_board
    .map((item) => '<li>' + esc((t('integrityReason')[item.reason] || item.reason)) + ': ' + item.count + '</li>')
    .join('');
  $('integrity-note').textContent = t('integrityNote', { n: integ.board_bridge_or_staking_rows });
}

function cardHtml(row) {
  const badge = row.is_watchlist
    ? ' <span class="badge watch">' + esc(t('watchlist')) + '</span>'
    : '';
  return (
    '<button class="card" type="button" data-slug="' +
    esc(row.slug) +
    '">' +
    '<span class="rank">#' +
    row.rank +
    badge +
    '</span>' +
    '<h3>' +
    esc(row.name) +
    '</h3>' +
    '<p class="cat">' +
    esc(row.category || t('noCategory')) +
    '</p>' +
    '<div class="big" title="' +
    money(row.implied_value_usd) +
    '">' +
    shortMoney(row.implied_value_usd) +
    '</div>' +
    '<p class="sub">TVL ' +
    shortMoney(row.tvl_usd) +
    ' · 7 ' +
    t('daysWord') +
    ' ' +
    pct(row.change_7d) +
    ' · ' +
    ageText(row.age_days) +
    '</p>' +
    '<div class="bar"><span style="width:' +
    row.score +
    '%"></span></div>' +
    '<p class="sub">' +
    t('scoreWord') +
    ' ' +
    row.score +
    ' / 100</p>' +
    '</button>'
  );
}

function renderTop() {
  $('top-cards').innerHTML = rows
    .slice(0, 10)
    .map(cardHtml)
    .join('');
}

const compareSet = new Set();
let sortKey = 'implied';

function currentFilters() {
  return {
    q: $('q').value.trim().toLowerCase(),
    chain: $('f-chain').value,
    cat: $('f-cat').value,
    tvl: Number($('f-tvl').value),
    growth: $('f-growth').value,
    age: Number($('f-age').value),
    sort: sortKey,
  };
}

function filteredRows() {
  const f = currentFilters();
  let list = rows.filter((r) => {
    if (f.chain && !r.chains.includes(f.chain)) return false;
    if (f.cat && r.category !== f.cat) return false;
    if (r.tvl_usd < f.tvl) return false;
    if (f.growth === 'pos' && !(r.change_7d !== null && r.change_7d > 0)) return false;
    if (f.growth === 'neg' && !(r.change_7d !== null && r.change_7d < 0)) return false;
    if (r.age_days < f.age) return false;
    if (f.q) {
      const hay = (r.name + ' ' + (r.category || '') + ' ' + r.chains.join(' ')).toLowerCase();
      if (!hay.includes(f.q)) return false;
    }
    return true;
  });
  const by = {
    implied: (a, b) => b.implied_value_usd - a.implied_value_usd,
    farmhour: (a, b) => b.implied_per_farm_hour_usd - a.implied_per_farm_hour_usd,
    name: (a, b) => a.name.localeCompare(b.name),
    tvl: (a, b) => b.tvl_usd - a.tvl_usd,
    change: (a, b) => (b.change_7d || 0) - (a.change_7d || 0),
    age: (a, b) => b.age_days - a.age_days,
  };
  list = list.slice().sort(by[f.sort] || by.implied);
  return list;
}

// Risk in plain words, from the snapshot's own fields only.
function riskLevel(row) {
  if (row.change_7d !== null && row.change_7d <= -15) return 'risk';
  if (row.age_days < 90) return 'risk';
  if (row.chain_count === 1) return 'caution';
  if (row.tvl_usd < 10000000) return 'caution';
  return 'safe';
}

function riskWord(level) {
  if (level === 'risk') return t('riskRisky');
  if (level === 'caution') return t('riskCaution');
  return t('riskSafe');
}

function riskBadge(row) {
  return '<span class="badge ' + riskLevel(row) + '">' + esc(riskWord(riskLevel(row))) + '</span>';
}

// Verdict, in plain words, from the row's own numbers only. It is a
// model label for sorting the board, not investment advice. Rank is
// used, not score, because scores are very skewed (only 7 rows score
// 10 or more): rank gives a useful spread — 16 Consider, 84 Watch,
// 100 Skip on this board.
function verdictOf(row) {
  const peer = row.peer_token_rate === null ? 0 : row.peer_token_rate;
  if (row.rank <= 20 && peer >= 0.1 && riskLevel(row) !== 'risk') return 'consider';
  if (row.rank <= 100) return 'watch';
  return 'skip';
}

function verdictWord(v) {
  if (v === 'consider') return t('verdictConsider');
  if (v === 'watch') return t('verdictWatch');
  return t('verdictSkip');
}

function verdictBadge(row) {
  const v = verdictOf(row);
  return '<span class="badge verdict-' + v + '">' + esc(verdictWord(v)) + '</span>';
}

// Sensitivity: recompute the implied value with one input moved, in
// the same way the model does (factors rounded to 2 decimals).
// TVL scales the value directly; a 7-day change moves the growth
// factor; age moves the maturity factor; chains move the spread.
function impliedWith(row, change) {
  const chg = change.change_7d !== undefined ? change.change_7d : row.change_7d;
  const age = change.age_days !== undefined ? Math.max(0, change.age_days) : row.age_days;
  const chains = change.chain_count !== undefined ? Math.max(1, change.chain_count) : row.chain_count;
  const tvl = change.tvl_usd !== undefined ? change.tvl_usd : row.tvl_usd;
  const c = chg === null ? 0 : chg;
  const clamped = Math.max(-40, Math.min(80, c));
  const growth = Math.round((1 + (clamped / 100) * 0.4) * 100) / 100;
  const maturity = Math.round((0.5 + (Math.min(age, 730) / 730) * 0.5) * 100) / 100;
  const extra = Math.min(Math.max(chains - 1, 0), 4);
  const spread = Math.round((1 + 0.02 * extra) * 100) / 100;
  return Math.max(1, Math.round(tvl * 0.2 * growth * maturity * spread));
}

function sensitivityRows(row) {
  const base = row.change_7d === null ? 0 : row.change_7d;
  return [
    { label: t('sensBase'), value: row.implied_value_usd },
    { label: t('sensTvlUp'), value: impliedWith(row, { tvl_usd: row.tvl_usd * 1.1 }) },
    { label: t('sensTvlDown'), value: impliedWith(row, { tvl_usd: row.tvl_usd * 0.9 }) },
    { label: t('sensChangeUp'), value: impliedWith(row, { change_7d: base + 10 }) },
    { label: t('sensChangeDown'), value: impliedWith(row, { change_7d: base - 10 }) },
    { label: t('sensAgeUp'), value: impliedWith(row, { age_days: row.age_days + 180 }) },
    { label: t('sensAgeDown'), value: impliedWith(row, { age_days: row.age_days - 180 }) },
    { label: t('sensChainUp'), value: impliedWith(row, { chain_count: row.chain_count + 1 }) },
    { label: t('sensChainDown'), value: impliedWith(row, { chain_count: row.chain_count - 1 }) },
  ];
}

// Export the rows currently shown (after search and filters) as a
// file the user can open in a spreadsheet or a script.
function downloadFile(name, text, type) {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportCSV() {
  const head = ['rank', 'name', 'category', 'chains', 'tvl_usd', 'change_7d', 'age_days', 'implied_value_usd', 'expected_usd', 'peer_token_rate', 'score', 'implied_per_farm_hour_usd', 'farm_gas_estimate_usd', 'farm_estimated_outlay_usd', 'farm_net_per_hour_usd', 'verdict'];
  const q = (v) => '"' + String(v === null || v === undefined ? '' : v).replace(/"/g, '""') + '"';
  const lines = [head.join(',')];
  for (const r of filteredRows()) {
    lines.push([
      r.rank, q(r.name), q(r.category || ''), q(r.chains.join(';')), r.tvl_usd,
      r.change_7d === null ? '' : r.change_7d, r.age_days, r.implied_value_usd,
      r.expected_usd, r.peer_token_rate === null ? '' : r.peer_token_rate,
      r.score, r.implied_per_farm_hour_usd, r.farm_gas_estimate_usd, r.farm_estimated_outlay_usd, r.farm_net_per_hour_usd, verdictOf(r),
    ].join(','));
  }
  downloadFile('pre-radar-stage.csv', lines.join('\n') + '\n', 'text/csv');
}

function exportJSON() {
  const data = filteredRows().map((r) => ({
    rank: r.rank,
    slug: r.slug,
    name: r.name,
    category: r.category,
    chains: r.chains,
    tvl_usd: r.tvl_usd,
    change_7d: r.change_7d,
    age_days: r.age_days,
    implied_value_usd: r.implied_value_usd,
    expected_usd: r.expected_usd,
    peer_token_rate: r.peer_token_rate,
    score: r.score,
    implied_per_farm_hour_usd: r.implied_per_farm_hour_usd,
    farm_gas_estimate_usd: r.farm_gas_estimate_usd,
    farm_estimated_outlay_usd: r.farm_estimated_outlay_usd,
    farm_net_per_hour_usd: r.farm_net_per_hour_usd,
    verdict: verdictOf(r),
  }));
  downloadFile('pre-radar-stage.json', JSON.stringify({ as_of: meta.as_of, source: meta.source, rows: data }, null, 2) + '\n', 'application/json');
}

// Deposit slider in the detail panel: the same protocol, seen with
// the reader's own deposit instead of the plan's $50–$250 default.
let detailRow = null;
function updateDeposit() {
  if (!detailRow) return;
  const slider = $('deposit-slider');
  const deposit = Number(slider.value);
  $('deposit-value').textContent = '$' + deposit;
  const perDollar = (detailRow.implied_value_usd / deposit).toFixed(2);
  const perDollarExpected = (detailRow.expected_usd / deposit).toFixed(2);
  $('detail-deposit').textContent =
    t('depositPerDollar') + ': $' + perDollar + ' · ' +
    t('depositExpected') + ': $' + perDollarExpected + ' · ' +
    t('depositOutlay', { outlay: money(deposit + detailRow.farm_gas_estimate_usd), deposit: money(deposit), gas: money(detailRow.farm_gas_estimate_usd) });
}

// Dark theme: the page starts light (dark header, light body); the
// toggle makes the whole page dark. The choice is remembered.
function applyTheme() {
  let dark = false;
  try { dark = localStorage.getItem('pre-radar-theme') === 'dark'; } catch (e) { /* private mode */ }
  document.documentElement.classList.toggle('dark', dark);
  const btn = $('theme-toggle');
  if (btn) {
    btn.textContent = dark ? t('themeLight') : t('themeDark');
    btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
  }
  return dark;
}

function renderBoard() {
  const list = filteredRows();
  $('count').textContent = t('countShown', { n: list.length, total: rows.length });
  $('board-body').innerHTML = list
    .map((r) => {
      const checked = compareSet.has(r.slug) ? ' checked' : '';
      const cls = r.change_7d === null ? '' : r.change_7d >= 0 ? 'up' : 'down';
      return (
        '<tr data-slug="' +
        esc(r.slug) +
        '">' +
        '<td><input type="checkbox" data-compare="' +
        esc(r.slug) +
        '"' +
        checked +
        ' aria-label="' +
        esc(t('compareAria', { name: r.name })) +
        '"></td>' +
        '<td>' +
        r.rank +
        '</td>' +
        '<td>' +
        esc(r.name) +
        (r.is_watchlist ? ' <span class="badge watch">W</span>' : '') +
        '</td>' +
        '<td>' +
        esc(r.category || '—') +
        '</td>' +
        '<td class="num" title="' +
        money(r.tvl_usd) +
        '">' +
        shortMoney(r.tvl_usd) +
        '</td>' +
        '<td class="num ' +
        cls +
        '">' +
        pct(r.change_7d) +
        '</td>' +
        '<td class="num">' +
        ageText(r.age_days) +
        '</td>' +
        '<td class="num">' +
        r.chain_count +
        '</td>' +
        '<td class="num" title="' +
        money(r.implied_value_usd) +
        '">' +
        shortMoney(r.implied_value_usd) +
        '</td>' +
        '<td class="num" title="' +
        money(r.implied_per_farm_hour_usd) +
        '">' +
        shortMoney(r.implied_per_farm_hour_usd) +
        '</td>' +
        '<td class="num">' +
        r.score +
        '</td>' +
        '<td>' +
        riskBadge(r) +
        '</td>' +
        '<td>' +
        verdictBadge(r) +
        '</td>' +
        '</tr>'
      );
    })
    .join('');
  $('board-cards').innerHTML = list.map(cardHtml).join('');
  updateCompareBar();
}

function fillSelects() {
  const chains = [...new Set(rows.flatMap((r) => r.chains))].sort();
  const cats = [...new Set(rows.map((r) => r.category).filter(Boolean))].sort();
  for (const c of chains) {
    const o = document.createElement('option');
    o.value = c;
    o.textContent = c;
    $('f-chain').appendChild(o);
  }
  for (const c of cats) {
    const o = document.createElement('option');
    o.value = c;
    o.textContent = c;
    $('f-cat').appendChild(o);
  }
}

function updateCompareBar() {
  const bar = $('compare-bar');
  if (compareSet.size === 0) {
    bar.hidden = true;
    $('compare').hidden = true;
    return;
  }
  bar.hidden = false;
  $('compare-label').textContent = t('compareSelected', { n: compareSet.size });
}

function peerText(r) {
  if (r.peer_token_rate === null) return t('peerNone');
  return t('peerText', { p: (r.peer_token_rate * 100).toFixed(0), n: r.peer_token_n, c: r.category || t('noCategory'), h: r.peer_token_has });
}

function renderCompare() {
  const chosen = rows.filter((r) => compareSet.has(r.slug));
  if (chosen.length === 0) {
    $('compare').hidden = true;
    return;
  }
  $('compare').hidden = false;
  $('compare').innerHTML = chosen
    .map((r) => {
      return (
        '<div class="col"><h3>' +
        esc(r.name) +
        '</h3><dl>' +
        '<dt>' + esc(t('rankWord')) + '</dt><dd>#' +
        r.rank +
        ' (' +
        t('rangeWord') +
        ' ' +
        r.rank_low +
        '–' +
        r.rank_high +
        ')</dd>' +
        '<dt>TVL</dt><dd>' +
        shortMoney(r.tvl_usd) +
        '</dd>' +
        '<dt>' + esc(t('sortChange')) + '</dt><dd>' +
        pct(r.change_7d) +
        '</dd>' +
        '<dt>' + esc(t('sortAge')) + '</dt><dd>' +
        ageText(r.age_days) +
        '</dd>' +
        '<dt>' + esc(t('thChains')) + '</dt><dd>' +
        r.chain_count +
        ' (' +
        esc(r.chains.slice(0, 4).join(', ')) +
        ')</dd>' +
        '<dt>' + esc(t('sortImplied')) + '</dt><dd>' +
        shortMoney(r.implied_value_usd) +
        '</dd>' +
        '<dt>' + esc(t('thRisk')) + '</dt><dd>' +
        esc(riskWord(riskLevel(r))) +
        '</dd>' +
        '<dt>' + esc(t('dPeer')) + '</dt><dd>' +
        esc(peerText(r)) +
        '</dd>' +
        '<dt>' + esc(t('sortFarmHour')) + '</dt><dd>' +
        shortMoney(r.implied_per_farm_hour_usd) +
        ' ' +
        t('perWorkHour') +
        ' ' +
        fmtHours(r.farm_hours) +
        ' ' +
        t('modelRatio') +
        '</dd>' +
        '<dt>' + esc(t('growthFactor')) + '</dt><dd>' +
        r.growth_factor +
        '</dd>' +
        '<dt>' + esc(t('maturityFactor')) + '</dt><dd>' +
        r.maturity_factor +
        '</dd>' +
        '<dt>' + esc(t('spreadFactor')) + '</dt><dd>' +
        r.spread_factor +
        '</dd>' +
        '</dl></div>'
      );
    })
    .join('');
}

function showDetail(slug) {
  const row = rows.find((r) => r.slug === slug);
  if (!row) return;
  const check = impliedCheck(row);
  $('detail').hidden = false;
  $('detail-name').textContent = '#' + row.rank + ' ' + row.name;
  $('detail-sub').textContent =
    (row.category || t('noCategory')) +
    ' · TVL ' +
    shortMoney(row.tvl_usd) +
    ' · 7 ' +
    t('daysWord') +
    ' ' +
    pct(row.change_7d) +
    ' · ' +
    ageText(row.age_days) +
    ' · ' +
    row.chain_count +
    ' ' +
    t('chainsWord') +
    (row.is_watchlist ? ' · ' + t('watchlist') : '') +
    ' · ' +
    t('thVerdict') +
    ': ' +
    verdictWord(verdictOf(row)) +
    ' — ' +
    t('verdictNote');
  const same = check === row.implied_value_usd ? t('fSame') : t('fDiffers');
  $('detail-formula').innerHTML =
    '<li><span class="step-label">' + esc(t('fBase')) + '</span><span class="step-value">TVL ' +
    money(row.tvl_usd) +
    ' × 0,20 = ' +
    money(row.tvl_usd * 0.2) +
    '</span></li>' +
    '<li><span class="step-label">' + esc(t('fGrowth')) + '</span><span class="step-value">' + esc(t('fFactor')) +
    row.growth_factor +
    esc(t('fFromChange')) +
    pct(row.change_7d) +
    esc(t('fClampGrowth')) +
    '</span></li>' +
    '<li><span class="step-label">' + esc(t('fMaturity')) + '</span><span class="step-value">' + esc(t('fFactor')) +
    row.maturity_factor +
    esc(t('fFromAge')) +
    ageText(row.age_days) +
    esc(t('fCapAge')) +
    '</span></li>' +
    '<li><span class="step-label">' + esc(t('fSpread')) + '</span><span class="step-value">' + esc(t('fFactor')) +
    row.spread_factor +
    esc(t('fFromChains')) +
    row.chain_count +
    esc(t('fCapChains')) +
    '</span></li>' +
    '<li><span class="step-label">' + esc(t('fResult')) +
    ' ' +
    shortMoney(row.implied_value_usd) +
    '</span><span class="step-value">' + esc(t('fRecalc')) +
    money(check) + esc(same) +
    '</span></li>';
  $('detail-range').textContent = t('rangeText', { r: row.rank, lo: row.rank_low, hi: row.rank_high });
  $('detail-peer').textContent = row.peer_token_rate === null
    ? t('peerDetailNone')
    : t('peerDetail', { n: row.peer_token_n, c: row.category || t('noCategory'), h: row.peer_token_has, p: (row.peer_token_rate * 100).toFixed(0) });
  $('detail-expected').textContent = row.peer_token_rate === null
    ? t('peerDetailNone')
    : t('expectedText', { p: (row.peer_token_rate * 100).toFixed(0), n: row.peer_token_n, c: row.category || t('noCategory'), v: shortMoney(row.expected_usd) });
  $('detail-verdict').textContent = t('verdictText', { h: fmtHours(row.farm_hours), steps: row.farm_step_hours.map(fmtHours).join(' + '), v: shortMoney(row.implied_per_farm_hour_usd) });
  // Costed farm verdict: every dollar is an ESTIMATE from the
  // stated gas assumption plus the deposit, never snapshot data.
  // The per-step costs are shown with each farm step below.
  $('detail-cost').textContent = t('costText', { gas: money(row.farm_gas_estimate_usd), actions: row.farm_onchain_actions, gasEach: money(row.farm_gas_per_action_usd), perHour: '$' + row.farm_cost_per_hour_usd.toFixed(2), net: '$' + row.farm_net_per_hour_usd.toFixed(2) });
  const costNote = $('detail-cost-note');
  if (costNote) costNote.textContent = t('costNote');
  // Deposit slider: default is the plan's capital for this TVL
  // ($250 over $500m, $150 over $100m, $50 otherwise).
  detailRow = row;
  const slider = $('deposit-slider');
  slider.value = row.tvl_usd >= 500000000 ? 250 : row.tvl_usd >= 100000000 ? 150 : 50;
  $('detail-deposit-note').textContent = t('depositNote');
  updateDeposit();
  // Sensitivity table: one input moved at a time, value recomputed.
  $('detail-sensitivity').querySelector('tbody').innerHTML = sensitivityRows(row)
    .map((s) => '<tr><td>' + esc(s.label) + '</td><td class="num">' + money(s.value) + '</td></tr>')
    .join('');
  // Risk notes come from the board data in English; they are shown
  // as-is so no number is ever reworded by a translation.
  $('detail-risk').innerHTML = row.risk
    .map((n) => '<li>' + esc(n) + '</li>')
    .join('');
  $('detail-farm').innerHTML = row.farm_steps
    .map((s, i) => {
      const hours = row.farm_step_hours && row.farm_step_hours[i] !== undefined
        ? '<span class="step-time">±' + fmtHours(row.farm_step_hours[i]) + '</span>'
        : '';
      const cost = row.farm_step_costs_usd && row.farm_step_costs_usd[i] !== undefined
        ? '<span class="step-time">' + money(row.farm_step_costs_usd[i]) + ' est.</span>'
        : '';
      return '<li>' + esc(s) + hours + cost + '</li>';
    })
    .join('');
  if (location.hash !== '#p=' + row.slug) {
    history.replaceState(null, '', '#p=' + row.slug);
  }
  $('detail').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function hideDetail() {
  $('detail').hidden = true;
  history.replaceState(null, '', location.pathname + location.search);
}

// Apply the current language to every static label, then re-render
// the dynamic parts (facts, cards, board, compare, open detail).
function applyLang() {
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
    el.setAttribute('placeholder', t(el.dataset.i18nPh));
  });
  document.querySelectorAll('.lang-btn').forEach((b) => {
    const active = b.dataset.lang === lang;
    b.classList.toggle('active', active);
    b.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  applyTheme();
  try { localStorage.setItem('pre-radar-lang', lang); } catch (e) { /* private mode */ }
  fillFacts();
  renderTop();
  renderBoard();
  if (!$('compare').hidden) renderCompare();
  if (!$('detail').hidden && location.hash.startsWith('#p=')) showDetail(location.hash.slice(3));
}

function setLang(next) {
  if (!LANGS.includes(next)) return;
  lang = next;
  applyLang();
}

document.querySelectorAll('.lang-btn').forEach((b) => {
  if (!b.dataset.lang) return;
  b.addEventListener('click', () => setLang(b.dataset.lang));
});

$('theme-toggle').addEventListener('click', () => {
  let dark = false;
  try {
    dark = localStorage.getItem('pre-radar-theme') !== 'dark';
    localStorage.setItem('pre-radar-theme', dark ? 'dark' : 'light');
  } catch (e) { dark = !document.documentElement.classList.contains('dark'); }
  document.documentElement.classList.toggle('dark', dark);
  applyTheme();
});

$('export-csv').addEventListener('click', exportCSV);
$('export-json').addEventListener('click', exportJSON);
$('deposit-slider').addEventListener('input', updateDeposit);

document.addEventListener('click', (event) => {
  const card = event.target.closest('[data-slug]');
  if (card && !event.target.matches('input[type="checkbox"]')) {
    showDetail(card.dataset.slug);
    return;
  }
  const box = event.target.closest('[data-compare]');
  if (box) {
    const slug = box.dataset.compare;
    if (box.checked) {
      if (compareSet.size >= 3) {
        box.checked = false;
        alert(t('compareMax'));
        return;
      }
      compareSet.add(slug);
    } else {
      compareSet.delete(slug);
    }
    updateCompareBar();
  }
});

$('compare-show').addEventListener('click', renderCompare);
$('compare-clear').addEventListener('click', () => {
  compareSet.clear();
  document
    .querySelectorAll('[data-compare]')
    .forEach((box) => (box.checked = false));
  updateCompareBar();
});
$('detail-close').addEventListener('click', hideDetail);

for (const id of ['q', 'f-chain', 'f-cat', 'f-tvl', 'f-growth', 'f-age']) {
  $(id).addEventListener('input', renderBoard);
  $(id).addEventListener('change', renderBoard);
}

$('sort-buttons').addEventListener('click', (event) => {
  const btn = event.target.closest('[data-sort]');
  if (!btn) return;
  sortKey = btn.dataset.sort;
  document.querySelectorAll('.sort-btn').forEach((b) => {
    const active = b === btn;
    b.classList.toggle('active', active);
    b.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  renderBoard();
});

$('f-reset').addEventListener('click', () => {
  $('q').value = '';
  $('f-chain').value = '';
  $('f-cat').value = '';
  $('f-tvl').value = '0';
  $('f-growth').value = '';
  $('f-age').value = '0';
  sortKey = 'implied';
  document.querySelectorAll('.sort-btn').forEach((b) => {
    const active = b.dataset.sort === 'implied';
    b.classList.toggle('active', active);
    b.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  renderBoard();
});

fillSelects();
applyLang();
if (location.hash.startsWith('#p=')) {
  showDetail(location.hash.slice(3));
}
