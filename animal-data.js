const entries = [
  { name: "ニホンザル", category: "mammal", wiki: "ニホンザル", area: "さとやまの森" },
  { name: "エゾシカ", category: "mammal", wiki: "エゾシカ", area: "さとやまの森" },
  { name: "ニホンカモシカ", category: "mammal", wiki: "ニホンカモシカ", area: "さとやまの森" },
  { name: "ニホンリス", category: "mammal", wiki: "ニホンリス", area: "さとやまの森" },
  { name: "タンチョウ", category: "bird", wiki: "タンチョウ", area: "さとやまの森" },
  { name: "ルリカケス", category: "bird", wiki: "ルリカケス", area: "さとやまの森" },
  { name: "ニホンライチョウ", category: "bird", wiki: "ライチョウ", area: "さとやまの森" },
  { name: "フクロウ", category: "bird", wiki: "フクロウ", area: "さとやまの森" },
  { name: "オオコノハズク", category: "bird", wiki: "オオコノハズク", area: "さとやまの森", status: "治療中" },
  { name: "オオサンショウウオ", category: "amphibian", wiki: "オオサンショウウオ", area: "さとやまの森" },
  { name: "キリン", category: "mammal", wiki: "キリン", area: "アフリカ草原" },
  { name: "ヒガシクロサイ", category: "mammal", wiki: "クロサイ", area: "アフリカ草原", status: "移動予定" },
  { name: "カバ", category: "mammal", wiki: "カバ", area: "アフリカ草原" },
  { name: "コビトカバ", category: "mammal", wiki: "コビトカバ", area: "アフリカ草原" },
  { name: "ミーアキャット", category: "mammal", wiki: "ミーアキャット", area: "アフリカ草原" },
  { name: "アメリカバイソン", category: "mammal", wiki: "アメリカバイソン", area: "アフリカ草原" },
  { name: "ベニイロフラミンゴ", category: "bird", wiki: "ベニイロフラミンゴ", area: "アフリカ草原" },
  { name: "ヘビクイワシ", category: "bird", wiki: "ヘビクイワシ", area: "アフリカ草原" },
  { name: "ホオアカトキ", category: "bird", wiki: "ホオアカトキ", area: "アフリカ草原" },
  { name: "アジアゾウ", category: "mammal", wiki: "アジアゾウ", area: "アジアの森と湿地" },
  { name: "シセンレッサーパンダ", category: "mammal", wiki: "レッサーパンダ", area: "アジアの森と湿地", status: "シセン亜種" },
  { name: "マレーグマ", category: "mammal", wiki: "マレーグマ", area: "アジアの森と湿地" },
  { name: "コツメカワウソ", category: "mammal", wiki: "コツメカワウソ", area: "アジアの森と湿地" },
  { name: "ユーラシアカワウソ", category: "mammal", wiki: "ユーラシアカワウソ", area: "アジアの森と湿地" },
  { name: "アメリカバク", category: "mammal", wiki: "アメリカバク", area: "アジアの森と湿地" },
  { name: "ケープペンギン", category: "bird", wiki: "ケープペンギン", area: "アジアの森と湿地" },
  { name: "ニホンイシガメ", category: "reptile", wiki: "ニホンイシガメ", area: "アジアの森と湿地", winterArea: "熱帯館・小獣館" },
  { name: "アジアアロワナ", category: "other", wiki: "アジアアロワナ", area: "アジアの森と湿地" },
  { name: "アイアイ", category: "mammal", wiki: "アイアイ", area: "熱帯館・小獣館", status: "展示休止中" },
  { name: "ワオキツネザル", category: "mammal", wiki: "ワオキツネザル", area: "熱帯館・小獣館" },
  { name: "クロキツネザル", category: "mammal", wiki: "クロキツネザル", area: "熱帯館・小獣館" },
  { name: "ショウガラゴ", category: "mammal", wiki: "ショウガラゴ", area: "熱帯館・小獣館" },
  { name: "マヌルネコ", category: "mammal", wiki: "マヌルネコ", area: "熱帯館・小獣館" },
  { name: "ハダカデバネズミ", category: "mammal", wiki: "ハダカデバネズミ", area: "熱帯館・小獣館" },
  { name: "イリエワニ", category: "reptile", wiki: "イリエワニ", area: "熱帯館・小獣館" },
  { name: "マレーガビアル", category: "reptile", wiki: "マレーガビアル", area: "熱帯館・小獣館" },
  { name: "ガラパゴスゾウガメ", category: "reptile", wiki: "ガラパゴスゾウガメ", area: "熱帯館・小獣館" },
  { name: "グリーンイグアナ", category: "reptile", wiki: "グリーンイグアナ", area: "熱帯館・小獣館" },
  { name: "カイウサギ", category: "mammal", wiki: "カイウサギ", area: "ふれあい広場" },
  { name: "テンジクネズミ", category: "mammal", wiki: "テンジクネズミ", area: "ふれあい広場", aliases: ["モルモット"] },
  { name: "トカラウマ", category: "mammal", wiki: "トカラ馬", area: "ふれあい広場" },
  { name: "チャボ", category: "bird", wiki: "チャボ", area: "ふれあい広場" },
  { name: "オグロプレーリードッグ", category: "mammal", wiki: "オグロプレーリードッグ", area: "ふれあい広場" },
  { name: "スマトラトラ", category: "mammal", wiki: "スマトラトラ", area: "猛獣の丘" },
  { name: "ニシローランドゴリラ", category: "mammal", wiki: "ニシローランドゴリラ", area: "猛獣の丘" },
  { name: "ホッキョクグマ", category: "mammal", wiki: "ホッキョクグマ", area: "猛獣の丘" },
  { name: "ゼニガタアザラシ", category: "mammal", wiki: "ゼニガタアザラシ", area: "猛獣の丘" },
  { name: "ハシビロコウ", category: "bird", wiki: "ハシビロコウ", area: "猛獣の丘" }
];

const uenoZoo = {
  name: "上野動物園（東京都恩賜上野動物園）",
  location: "東京都台東区上野公園9-83",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=%E6%9D%B1%E4%BA%AC%E9%83%BD%E6%81%A9%E8%B3%9C%E4%B8%8A%E9%87%8E%E5%8B%95%E7%89%A9%E5%9C%92",
  sourceUrl: "https://www.tokyo-zoo.net/ueno/animals/index.html",
  verifiedAt: "2026-12-11"
};

export const animalCatalog = entries.map((animal) => ({ ...animal, zoos: [uenoZoo] }));

export const categoryLabels = {
  mammal: "哺乳類",
  reptile: "爬虫類",
  amphibian: "両生類",
  bird: "鳥類",
  other: "その他"
};
