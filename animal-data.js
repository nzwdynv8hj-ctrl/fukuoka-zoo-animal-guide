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

// --- 多言語データ（動物名・エリア名・ステータス・分類） ---
// 動物名の由来: Wikidata APIのラベル/言語版記事名（163件）、一般的な訳名（73件）、
// 英語名フォールバック（4件: ルリカケスth・オオコノハズクth・ホオアカトキth・トカラウマzh-CN）。
// 詳細は animal_names_i18n.csv を参照。
export const animalNamesI18n = {"ニホンザル": {"en": "Japanese macaque", "zh-CN": "日本猕猴", "ko": "일본원숭이", "th": "ลิงกังญี่ปุ่น", "vi": "Khỉ Nhật Bản", "wiki": {}}, "エゾシカ": {"en": "Hokkaido sika deer", "zh-CN": "北海道梅花鹿", "ko": "홋카이도 꽃사슴", "th": "กวางซิกะฮอกไกโด", "vi": "Hươu sao Hokkaido", "wiki": {}}, "ニホンカモシカ": {"en": "Japanese serow", "zh-CN": "日本鬣羚", "ko": "일본산양", "th": "เลียงผาญี่ปุ่น", "vi": "Tỳ linh Nhật Bản", "wiki": {"en": "Japanese serow", "zh-CN": "日本鬣羚", "ko": "일본산양", "th": "เลียงผาญี่ปุ่น", "vi": "Tỳ linh Nhật Bản"}}, "ニホンリス": {"en": "Japanese squirrel", "zh-CN": "日本松鼠", "ko": "일본청서", "th": "กระรอกญี่ปุ่น", "vi": "Sóc Nhật Bản", "wiki": {"en": "Japanese squirrel", "zh-CN": "日本松鼠", "ko": "일본청서", "vi": "Sóc Nhật Bản"}}, "タンチョウ": {"en": "Red-crowned Crane", "zh-CN": "丹顶鹤", "ko": "두루미", "th": "นกกระเรียนมงกุฎแดง", "vi": "Sếu Nhật Bản", "wiki": {"en": "Red-crowned crane", "zh-CN": "丹顶鹤", "ko": "두루미", "th": "นกกระเรียนมงกุฎแดง", "vi": "Sếu Nhật Bản"}}, "ルリカケス": {"en": "Lidth's Jay", "zh-CN": "琉球松鸦", "ko": "유리어치", "th": "Lidth's jay", "vi": "Chim giẻ cùi Lidth", "wiki": {"en": "Lidth's jay", "zh-CN": "琉球松鸦", "ko": "유리어치", "vi": "Garrulus lidthi"}}, "ニホンライチョウ": {"en": "Japanese rock ptarmigan", "zh-CN": "日本岩雷鸟", "ko": "일본뇌조", "th": "นกกระทาหิมะญี่ปุ่น", "vi": "Gà gô đá Nhật Bản", "wiki": {}}, "フクロウ": {"en": "Ural Owl", "zh-CN": "长尾林鸮", "ko": "긴점박이올빼미", "th": "นกเค้าแมวอูราล", "vi": "Cú Ural", "wiki": {"en": "Ural owl", "zh-CN": "長尾林鴞", "vi": "Strix uralensis"}}, "オオコノハズク": {"en": "Japanese Scops Owl", "zh-CN": "北领角鸮", "ko": "큰소쩍새", "th": "Japanese scops owl", "vi": "Cú mèo Nhật Bản", "wiki": {"en": "Japanese scops owl", "zh-CN": "北领角鸮", "ko": "큰소쩍새", "vi": "Otus semitorques"}}, "オオサンショウウオ": {"en": "Japanese giant salamander", "zh-CN": "日本大鲵", "ko": "일본장수도롱뇽", "th": "ซาลาแมนเดอร์ยักษ์ญี่ปุ่น", "vi": "Kỳ giông khổng lồ Nhật Bản", "wiki": {"en": "Japanese giant salamander", "zh-CN": "日本大鲵", "ko": "일본장수도롱뇽", "th": "ซาลาแมนเดอร์ยักษ์ญี่ปุ่น", "vi": "Kỳ giông khổng lồ Nhật Bản"}}, "キリン": {"en": "giraffe", "zh-CN": "长颈鹿", "ko": "기린", "th": "ยีราฟ", "vi": "Hươu cao cổ", "wiki": {"en": "Giraffe", "zh-CN": "长颈鹿", "ko": "기린", "th": "ยีราฟ (สกุล)", "vi": "Hươu cao cổ"}}, "ヒガシクロサイ": {"en": "Eastern black rhinoceros", "zh-CN": "东部黑犀牛", "ko": "동부검은코뿔소", "th": "แรดดำตะวันออก", "vi": "Tê giác đen phía đông", "wiki": {}}, "カバ": {"en": "Hippopotamus", "zh-CN": "河马", "ko": "하마", "th": "ฮิปโปโปเตมัส", "vi": "Hà mã", "wiki": {"en": "Hippopotamus", "zh-CN": "河马", "ko": "하마", "th": "ฮิปโปโปเตมัส", "vi": "Hà mã"}}, "コビトカバ": {"en": "Pygmy hippopotamus", "zh-CN": "倭河马", "ko": "피그미하마", "th": "ฮิปโปโปเตมัสแคระ", "vi": "Hà mã lùn", "wiki": {"en": "Pygmy hippopotamus", "zh-CN": "倭河马", "ko": "피그미하마", "th": "ฮิปโปโปเตมัสแคระ", "vi": "Hà mã lùn"}}, "ミーアキャット": {"en": "meerkat", "zh-CN": "狐獴", "ko": "미어캣", "th": "เมียร์แคต", "vi": "Meerkat", "wiki": {"en": "Meerkat", "zh-CN": "狐獴", "ko": "미어캣", "th": "เมียร์แคต", "vi": "Meerkat"}}, "アメリカバイソン": {"en": "American bison", "zh-CN": "北美野牛", "ko": "아메리카들소", "th": "ไบซันอเมริกา", "vi": "Bò rừng bizon Bắc Mỹ", "wiki": {"en": "American bison", "zh-CN": "美洲野牛", "ko": "아메리카들소", "th": "ไบซันอเมริกา", "vi": "Bò bison châu Mỹ"}}, "ベニイロフラミンゴ": {"en": "American Flamingo", "zh-CN": "美洲红鹳", "ko": "쿠바홍학", "th": "นกฟลามิงโกอเมริกัน", "vi": "Hồng hạc Mỹ", "wiki": {"en": "American flamingo", "zh-CN": "美洲紅鸛", "ko": "쿠바홍학", "vi": "Hồng hạc Mỹ"}}, "ヘビクイワシ": {"en": "Secretarybird", "zh-CN": "蛇鹫", "ko": "뱀잡이수리", "th": "นกเลขานุการ", "vi": "Diều ăn rắn", "wiki": {"en": "Secretarybird", "zh-CN": "蛇鷲", "ko": "뱀잡이수리", "th": "นกเลขานุการ", "vi": "Diều ăn rắn"}}, "ホオアカトキ": {"en": "Northern Bald Ibis", "zh-CN": "隐鹮", "ko": "붉은볼따오기", "th": "Northern bald ibis", "vi": "Cò quăm hói phương bắc", "wiki": {"en": "Northern bald ibis", "zh-CN": "隱䴉", "ko": "붉은볼따오기", "vi": "Cò quăm hói phương bắc"}}, "アジアゾウ": {"en": "Asian elephant", "zh-CN": "亚洲象", "ko": "아시아코끼리", "th": "ช้างเอเชีย", "vi": "Voi châu Á", "wiki": {"en": "Asian elephant", "zh-CN": "亚洲象", "ko": "아시아코끼리", "th": "ช้างเอเชีย", "vi": "Voi châu Á"}}, "シセンレッサーパンダ": {"en": "Sichuan red panda", "zh-CN": "四川小熊猫", "ko": "쓰촨레서판다", "th": "แพนด้าแดงเสฉวน", "vi": "Gấu trúc đỏ Tứ Xuyên", "wiki": {"en": "Red panda", "zh-CN": "喜馬拉雅小熊貓", "ko": "레서판다", "th": "แพนด้าแดง", "vi": "Gấu trúc đỏ"}}, "マレーグマ": {"en": "Sun bear", "zh-CN": "马来熊", "ko": "태양곰", "th": "หมีหมา", "vi": "Gấu chó", "wiki": {"en": "Sun bear", "zh-CN": "马来熊", "ko": "태양곰", "th": "หมีหมา", "vi": "Gấu chó"}}, "コツメカワウソ": {"en": "oriental small-clawed otter", "zh-CN": "亚洲小爪水獭", "ko": "작은발톱수달", "th": "นากเล็กเล็บสั้น", "vi": "Rái cá vuốt bé", "wiki": {"en": "Asian small-clawed otter", "zh-CN": "亞洲小爪水獺", "ko": "작은발톱수달", "th": "นากเล็กเล็บสั้น", "vi": "Rái cá vuốt bé"}}, "ユーラシアカワウソ": {"en": "Eurasian otter", "zh-CN": "欧亚水獭", "ko": "수달", "th": "นากใหญ่ธรรมดา", "vi": "Rái cá thường", "wiki": {"en": "Eurasian otter", "zh-CN": "歐亞水獺", "ko": "수달", "th": "นากใหญ่ธรรมดา", "vi": "Rái cá thường"}}, "アメリカバク": {"en": "South American tapir", "zh-CN": "南美貘", "ko": "남아메리카맥", "th": "สมเสร็จอเมริกาใต้", "vi": "Lợn vòi Nam Mỹ", "wiki": {"en": "South American tapir", "zh-CN": "南美貘", "ko": "남아메리카맥", "th": "สมเสร็จอเมริกาใต้", "vi": "Lợn vòi Nam Mỹ"}}, "ケープペンギン": {"en": "African Penguin", "zh-CN": "南非企鹅", "ko": "아프리카펭귄", "th": "เพนกวินแอฟริกา", "vi": "Chim cánh cụt châu Phi", "wiki": {"en": "African penguin", "zh-CN": "南非企鹅", "ko": "아프리카펭귄", "th": "เพนกวินแอฟริกา", "vi": "Chim cánh cụt châu Phi"}}, "ニホンイシガメ": {"en": "Japanese pond turtle", "zh-CN": "日本石龟", "ko": "일본돌거북", "th": "เต่าบ่อญี่ปุ่น", "vi": "Rùa ao Nhật Bản", "wiki": {"en": "Japanese pond turtle", "zh-CN": "日本石龜", "ko": "일본돌거북", "vi": "Mauremys japonica"}}, "アジアアロワナ": {"en": "Asian arowana", "zh-CN": "亚洲龙鱼", "ko": "아시아아로와나", "th": "ปลาตะพัด", "vi": "Cá rồng châu Á", "wiki": {"en": "Asian arowana", "zh-CN": "亞洲龍魚", "ko": "녹미어", "th": "ปลาตะพัด", "vi": "Cá rồng châu Á"}}, "アイアイ": {"en": "aye-aye", "zh-CN": "指猴", "ko": "아이아이", "th": "อาย-อาย", "vi": "Khỉ Aye-aye", "wiki": {"en": "Aye-aye", "zh-CN": "指猴", "ko": "아이아이", "th": "อาย-อาย", "vi": "Khỉ Aye-aye"}}, "ワオキツネザル": {"en": "ring-tailed lemur", "zh-CN": "环尾狐猴", "ko": "호랑꼬리여우원숭이", "th": "ลีเมอร์หางวงแหวน", "vi": "Vượn cáo đuôi vòng", "wiki": {"en": "Ring-tailed lemur", "zh-CN": "环尾狐猴", "ko": "호랑꼬리여우원숭이", "th": "ลีเมอร์หางวงแหวน", "vi": "Vượn cáo đuôi vòng"}}, "クロキツネザル": {"en": "Black lemur", "zh-CN": "黑美狐猴", "ko": "검은여우원숭이", "th": "ลีเมอร์ดำ", "vi": "Vượn cáo đen", "wiki": {"en": "Black lemur", "ko": "검은여우원숭이", "vi": "Vượn cáo đen"}}, "ショウガラゴ": {"en": "Senegal bushbaby", "zh-CN": "婴猴", "ko": "세네갈갈라고", "th": "บุชเบบี้เซเนกัล", "vi": "Vượn thỏ Senegal", "wiki": {"en": "Senegal bushbaby", "zh-CN": "婴猴", "ko": "세네갈갈라고", "vi": "Vượn thỏ Senegal"}}, "マヌルネコ": {"en": "Pallas's cat", "zh-CN": "兔狲", "ko": "마눌", "th": "แมวพัลลัส", "vi": "Mèo manul", "wiki": {"en": "Pallas's cat", "zh-CN": "兔猻", "ko": "마눌", "th": "แมวพัลลัส", "vi": "Mèo manul"}}, "ハダカデバネズミ": {"en": "naked mole-rat", "zh-CN": "裸鼹鼠", "ko": "벌거숭이뻐드렁니쥐", "th": "ตุ่นหนูไร้ขน", "vi": "Chuột dũi trụi lông", "wiki": {"en": "Naked mole-rat", "zh-CN": "裸鼹鼠", "ko": "벌거숭이뻐드렁니쥐", "vi": "Chuột dũi trụi lông"}}, "イリエワニ": {"en": "Saltwater crocodile", "zh-CN": "湾鳄", "ko": "바다악어", "th": "จระเข้น้ำเค็ม", "vi": "Cá sấu nước mặn", "wiki": {"en": "Saltwater crocodile", "zh-CN": "灣鱷", "ko": "바다악어", "th": "จระเข้น้ำเค็ม", "vi": "Cá sấu nước mặn"}}, "マレーガビアル": {"en": "false gharial", "zh-CN": "马来长吻鳄", "ko": "말레이가비알", "th": "ตะโขง", "vi": "Cá sấu Mã Lai", "wiki": {"en": "False gharial", "zh-CN": "馬來長吻鱷", "ko": "말레이가비알", "th": "ตะโขง", "vi": "Cá sấu Mã Lai"}}, "ガラパゴスゾウガメ": {"en": "Galápagos tortoise", "zh-CN": "加拉帕戈斯象龟", "ko": "갈라파고스땅거북", "th": "เต่ายักษ์กาลาปาโกส", "vi": "Rùa Galápagos", "wiki": {"en": "Galápagos tortoise", "zh-CN": "加拉帕戈斯象龜", "ko": "갈라파고스땅거북", "th": "เต่ายักษ์กาลาปาโกส", "vi": "Rùa Galápagos"}}, "グリーンイグアナ": {"en": "green iguana", "zh-CN": "美洲鬣蜥", "ko": "녹색이구아나", "th": "อิกัวนาเขียว", "vi": "Cự đà xanh", "wiki": {"en": "Green iguana", "zh-CN": "美洲鬣蜥", "ko": "녹색이구아나", "th": "อิกัวนาเขียว", "vi": "Cự đà xanh"}}, "カイウサギ": {"en": "domestic rabbit", "zh-CN": "家兔", "ko": "집토끼", "th": "กระต่ายบ้าน", "vi": "Thỏ nhà", "wiki": {"en": "Domestic rabbit", "zh-CN": "家兔", "ko": "집토끼", "vi": "Thỏ nhà"}}, "テンジクネズミ": {"en": "Guinea pig", "zh-CN": "豚鼠", "ko": "기니피그", "th": "หนูตะเภา", "vi": "Chuột lang", "wiki": {}}, "トカラウマ": {"en": "Tokara horse", "zh-CN": "Tokara horse", "ko": "도카라말", "th": "ม้าโทการะ", "vi": "Ngựa Tokara", "wiki": {}}, "チャボ": {"en": "Japanese bantam (Chabo)", "zh-CN": "日本矮脚鸡", "ko": "일본차보", "th": "ไก่แจ้ญี่ปุ่น", "vi": "Gà tre Nhật Bản", "wiki": {}}, "オグロプレーリードッグ": {"en": "black-tailed prairie dog", "zh-CN": "黑尾草原犬鼠", "ko": "검은꼬리프레리도그", "th": "แพรรีด็อกหางดำ", "vi": "Cầy thảo nguyên đuôi đen", "wiki": {"en": "Black-tailed prairie dog", "zh-CN": "黑尾草原犬鼠", "ko": "검은꼬리프레리도그", "vi": "Cầy thảo nguyên đuôi đen"}}, "スマトラトラ": {"en": "Sumatran tiger", "zh-CN": "苏门答腊虎", "ko": "수마트라호랑이", "th": "เสือโคร่งสุมาตรา", "vi": "Hổ Sumatra", "wiki": {}}, "ニシローランドゴリラ": {"en": "Western lowland gorilla", "zh-CN": "西部低地大猩猩", "ko": "서부로랜드고릴라", "th": "กอริลลาที่ราบลุ่มตะวันตก", "vi": "Khỉ đột đất thấp phía tây", "wiki": {"en": "Western gorilla", "zh-CN": "西部大猩猩", "ko": "서부고릴라", "th": "กอริลลาตะวันตก", "vi": "Gorilla gorilla"}}, "ホッキョクグマ": {"en": "Polar bear", "zh-CN": "北极熊", "ko": "북극곰", "th": "หมีขาว", "vi": "Gấu trắng Bắc Cực", "wiki": {"en": "Polar bear", "zh-CN": "北極熊", "ko": "북극곰", "th": "หมีขาว", "vi": "Gấu trắng Bắc Cực"}}, "ゼニガタアザラシ": {"en": "Harbor seal", "zh-CN": "港海豹", "ko": "점박이물범", "th": "แมวน้ำท่าเรือ", "vi": "Hải cẩu cảng biển", "wiki": {"en": "Harbor seal", "zh-CN": "港海豹", "ko": "점박이물범", "th": "แมวน้ำท่าเรือ", "vi": "Hải cẩu cảng biển"}}, "ハシビロコウ": {"en": "Shoebill", "zh-CN": "鲸头鹳", "ko": "넓적부리황새", "th": "นกกระสาปากพลั่ว", "vi": "Cò mỏ giày", "wiki": {"en": "Shoebill", "zh-CN": "鲸头鹳", "ko": "넓적부리황새", "th": "นกกระสาปากพลั่ว", "vi": "Cò mỏ giày"}}};
export const areaLabelsI18n = {"さとやまの森": {"en": "Satoyama Forest", "zh-CN": "里山森林", "ko": "사토야마 숲", "th": "ป่าซาโตยามะ", "vi": "Rừng Satoyama"}, "アフリカ草原": {"en": "African Savanna", "zh-CN": "非洲草原", "ko": "아프리카 초원", "th": "ทุ่งหญ้าแอฟริกา", "vi": "Thảo nguyên châu Phi"}, "アジアの森と湿地": {"en": "Asian Forest & Wetland", "zh-CN": "亚洲森林与湿地", "ko": "아시아 숲과 습지", "th": "ป่าและพื้นที่ชุ่มน้ำเอเชีย", "vi": "Rừng và đất ngập nước châu Á"}, "熱帯館・小獣館": {"en": "Tropical House & Small Mammal House", "zh-CN": "热带馆・小兽馆", "ko": "열대관・소동물관", "th": "อาคารเขตร้อนและสัตว์เล็ก", "vi": "Nhà nhiệt đới & thú nhỏ"}, "ふれあい広場": {"en": "Petting Plaza", "zh-CN": "互动广场", "ko": "교감 광장", "th": "ลานสัมผัสสัตว์", "vi": "Quảng trường giao lưu"}, "猛獣の丘": {"en": "Predator Hill", "zh-CN": "猛兽之丘", "ko": "맹수 언덕", "th": "เนินสัตว์นักล่า", "vi": "Đồi thú dữ"}};
export const statusLabelsI18n = {"展示中": {"en": "On display", "zh-CN": "展出中", "ko": "전시 중", "th": "กำลังจัดแสดง", "vi": "Đang trưng bày"}, "治療中": {"en": "Under treatment", "zh-CN": "治疗中", "ko": "치료 중", "th": "อยู่ระหว่างการรักษา", "vi": "Đang điều trị"}, "展示休止中": {"en": "Display suspended", "zh-CN": "暂停展出", "ko": "전시 중단 중", "th": "งดจัดแสดงชั่วคราว", "vi": "Tạm ngừng trưng bày"}, "移動予定": {"en": "Scheduled to move", "zh-CN": "计划迁移", "ko": "이동 예정", "th": "มีกำหนดย้าย", "vi": "Sắp di chuyển"}, "シセン亜種": {"en": "Sichuan subspecies", "zh-CN": "四川亚种", "ko": "쓰촨 아종", "th": "ชนิดย่อยเสฉวน", "vi": "Phân loài Tứ Xuyên"}};
export const categoryLabelsI18n = {"mammal": {"ja": "哺乳類", "en": "Mammals", "zh-CN": "哺乳类", "ko": "포유류", "th": "สัตว์เลี้ยงลูกด้วยนม", "vi": "Thú"}, "reptile": {"ja": "爬虫類", "en": "Reptiles", "zh-CN": "爬行类", "ko": "파충류", "th": "สัตว์เลื้อยคลาน", "vi": "Bò sát"}, "amphibian": {"ja": "両生類", "en": "Amphibians", "zh-CN": "两栖类", "ko": "양서류", "th": "สัตว์สะเทินน้ำสะเทินบก", "vi": "Lưỡng cư"}, "bird": {"ja": "鳥類", "en": "Birds", "zh-CN": "鸟类", "ko": "조류", "th": "นก", "vi": "Chim"}, "other": {"ja": "その他", "en": "Other", "zh-CN": "其他", "ko": "기타", "th": "อื่นๆ", "vi": "Khác"}};
export function animalDisplayName(nameJa, lang) {
  if (!lang || lang === "ja") return nameJa;
  const entry = animalNamesI18n[nameJa];
  return (entry && entry[lang]) || nameJa;
}
export function areaDisplayName(areaJa, lang) {
  if (!lang || lang === "ja") return areaJa;
  const entry = areaLabelsI18n[areaJa];
  return (entry && entry[lang]) || areaJa;
}
export function statusDisplayName(statusJa, lang) {
  if (!lang || lang === "ja") return statusJa;
  const entry = statusLabelsI18n[statusJa];
  return (entry && entry[lang]) || statusJa;
}
