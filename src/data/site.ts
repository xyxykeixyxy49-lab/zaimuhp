// 会社の基本情報・メニュー。文言を変えるときはまずここを編集する。
// 【要確認】の付いた項目は、中川さんに確認が取れたら差し替える（GitHub issue #15）。
export const site = {
  name: 'compassion consulting株式会社',
  nameKana: 'コンパッションコンサルティング',
  nameEn: 'compassion consulting Inc.',
  shortName: 'compassion consulting',
  motto: '利よりも、義を。',
  mottoEn: 'Righteousness over profit.',
  description:
    'compassion consulting株式会社（コンパッションコンサルティング）は、「利よりも、義を。」を信条に、経営シミュレーション研修「未来経営ラボ」、伴走型の財務支援、営業支援で、経営者と組織の判断を支える会社です。',
  representative: '中川 達也',
  representativeTitle: '代表取締役',
  founded: '2026年',
  // 【要確認】郵便番号がドメイン登録（185-0032 日吉町）と旧サイト（185-0012）で食い違うため、確認が取れるまで市区までにとどめる
  address: '東京都国分寺市',
  email: 'info@compassion-c.com',
  tel: '080-1122-7217',
  business: ['研修事業（経営シミュレーション研修「未来経営ラボ」）', '財務支援事業（伴走型の財務支援）', '営業支援事業', '各種セミナーの開催'],
};

// 「大切にしていること」の背景写真（トップ・会社概要で共通。差し替えはここだけ）
// Unsplash の無料写真（Unsplashライセンス：商用利用可・クレジット表記不要）
// 出典: https://unsplash.com/photos/2WHTac8jVA8
export const valuesBgPhoto = '/photos/tokyo-skyline.jpg';

// 3つの事業。トップ・メニュー・各ページで共通に使う
export const services = [
  {
    href: '/training/',
    no: '01',
    en: 'Training',
    label: '研修事業',
    name: '未来経営ラボ',
    lead: '経営シミュレーション研修で、会社の数字と意思決定のつながりを体で覚える。助成金の活用までまとめてご案内します。',
    photo: '/photos/ai-training.jpg',
    photoAi: true, // AI生成の画像。近くに小さく「※写真はイメージです」を添える（PhotoNote）
  },
  {
    href: '/finance/',
    no: '02',
    en: 'Finance',
    label: '財務支援事業',
    name: '伴走型の財務支援',
    lead: 'お金の流れを見える化し、固定費・税・資金繰りを整える。数字にもとづく判断を、経営者のそばで支えます。',
    photo: '/photos/ai-finance.jpg',
    photoAi: true,
  },
  {
    href: '/sales/',
    no: '03',
    en: 'Sales',
    label: '営業支援事業',
    name: '営業の仕組みづくり',
    lead: '数字の裏づけのある営業計画と、紹介が生まれる関係づくり。売上を「たまたま」から「仕組み」へ。',
    photo: '/photos/ai-sales.jpg',
    photoAi: true,
  },
] as const;

export const nav = [
  ...services.map((s) => ({ href: s.href, label: s.label })),
  { href: '/company/', label: '会社概要' },
  { href: '/news/', label: 'お知らせ・イベント' },
];

export const footerNav = [
  { href: '/', label: 'トップ' },
  ...nav,
  { href: '/contact/', label: 'お問い合わせ' },
  { href: '/cancel-policy/', label: 'キャンセルポリシー' },
  { href: '/privacy/', label: 'プライバシーポリシー' },
];

// お問い合わせの種類（フォームとメールの件名で使う）
export const contactTopics = ['研修（未来経営ラボ）について', '財務支援について', '営業支援について', 'セミナー・イベントについて', 'その他'] as const;
