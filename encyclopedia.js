import {
  animalCatalog,
  animalNamesI18n,
  categoryLabelsI18n,
  animalDisplayName,
  areaDisplayName,
  statusDisplayName,
  animalGuideI18n,
  habitatRegionLabels,
  habitatUiText,
  habitatMapSvg,
  habitatMapDefsSvg
} from "./animal-data.js";

const searchInput = document.getElementById("animalSearch");
const results = document.getElementById("animalResults");
const resultCount = document.getElementById("resultCount");
const filterButtons = [...document.querySelectorAll("[data-category]")];
let activeCategory = "all";

const lang = () => (window.__aobaLang ? window.__aobaLang() : "ja");

// カード内ラベルの6言語辞書
const CARD_TEXT = {
  ja: {
    count: (n, cat) => `${n}種を表示${cat ? `（${cat}）` : ""}`,
    empty: "条件に一致する動物は見つかりませんでした。",
    area: (area) => `あおば丘動物園（架空設定）：${area}`,
    status: (status) => `展示状況（デモ設定）：${status}`,
    onDisplay: "展示中（デモ設定）",
    zooHeading: "全国の動物園での飼育情報",
    zooRow: (name, location, date) => `${name} — ${location}（飼育種出典確認：${date}）`,
    map: "地図で場所を見る ↗",
    source: "飼育情報の出典 ↗",
    noRecords: "実在園での飼育記録は、公式出典の確認後に掲載します。",
    wikipedia: "Wikipediaで詳しく見る ↗",
    uenoName: "上野動物園（東京都恩賜上野動物園）",
    uenoLocation: "東京都台東区上野公園9-83"
  },
  en: {
    count: (n, cat) => `Showing ${n} species${cat ? ` (${cat})` : ""}`,
    empty: "No animals matched your search.",
    area: (area) => `Aoba Hill Zoo (fictional setting): ${area}`,
    status: (status) => `Display status (demo setting): ${status}`,
    onDisplay: "On display (demo setting)",
    zooHeading: "Animals kept at zoos across Japan",
    zooRow: (name, location, date) => `${name} — ${location} (source checked: ${date})`,
    map: "View location on map ↗",
    source: "Source of keeping information ↗",
    noRecords: "Records for real zoos will be published after checking official sources.",
    wikipedia: "Learn more on Wikipedia ↗",
    uenoName: "Ueno Zoo (Tokyo Metropolitan Ueno Zoological Gardens)",
    uenoLocation: "9-83 Ueno Park, Taito City, Tokyo"
  },
  "zh-CN": {
    count: (n, cat) => `显示${n}种${cat ? `（${cat}）` : ""}`,
    empty: "没有找到符合条件的动物。",
    area: (area) => `青叶丘动物园（虚构设定）：${area}`,
    status: (status) => `展出情况（演示设定）：${status}`,
    onDisplay: "展出中（演示设定）",
    zooHeading: "全国动物园饲养信息",
    zooRow: (name, location, date) => `${name} — ${location}（饲养信息来源确认：${date}）`,
    map: "在地图上查看位置 ↗",
    source: "饲养信息来源 ↗",
    noRecords: "真实动物园的饲养记录将在确认官方来源后刊载。",
    wikipedia: "在维基百科查看详情 ↗",
    uenoName: "上野动物园（东京都恩赐上野动物园）",
    uenoLocation: "东京都台东区上野公园9-83"
  },
  ko: {
    count: (n, cat) => `${n}종 표시${cat ? ` (${cat})` : ""}`,
    empty: "조건에 맞는 동물을 찾지 못했습니다.",
    area: (area) => `아오바 언덕 동물원 (가상 설정): ${area}`,
    status: (status) => `전시 상황 (데모 설정): ${status}`,
    onDisplay: "전시 중 (데모 설정)",
    zooHeading: "전국 동물원의 사육 정보",
    zooRow: (name, location, date) => `${name} — ${location} (사육종 출처 확인: ${date})`,
    map: "지도에서 위치 보기 ↗",
    source: "사육 정보 출처 ↗",
    noRecords: "실재 동물원의 사육 기록은 공식 출처 확인 후 게재합니다.",
    wikipedia: "위키백과에서 자세히 보기 ↗",
    uenoName: "우에노 동물원 (도쿄도 은사 우에노 동물원)",
    uenoLocation: "도쿄도 다이토구 우에노공원 9-83"
  },
  th: {
    count: (n, cat) => `แสดง ${n} ชนิด${cat ? ` (${cat})` : ""}`,
    empty: "ไม่พบสัตว์ที่ตรงกับเงื่อนไข",
    area: (area) => `สวนสัตว์อาโอบะฮิลล์ (เรื่องสมมติ): ${area}`,
    status: (status) => `สถานะการจัดแสดง (เดโม): ${status}`,
    onDisplay: "กำลังจัดแสดง (เดโม)",
    zooHeading: "ข้อมูลการเลี้ยงในสวนสัตว์ทั่วประเทศ",
    zooRow: (name, location, date) => `${name} — ${location} (ตรวจสอบแหล่งข้อมูล: ${date})`,
    map: "ดูตำแหน่งบนแผนที่ ↗",
    source: "แหล่งข้อมูลการเลี้ยง ↗",
    noRecords: "บันทึกของสวนสัตว์จริงจะเผยแพร่หลังตรวจสอบแหล่งทางการ",
    wikipedia: "ดูรายละเอียดในวิกิพีเดีย ↗",
    uenoName: "สวนสัตว์อุเอโนะ (สวนสัตว์อุเอโนะ กรุงโตเกียว)",
    uenoLocation: "9-83 สวนอุเอโนะ เขตไทโต โตเกียว"
  },
  vi: {
    count: (n, cat) => `Hiển thị ${n} loài${cat ? ` (${cat})` : ""}`,
    empty: "Không tìm thấy loài nào phù hợp.",
    area: (area) => `Sở thú Aoba Hill (hư cấu): ${area}`,
    status: (status) => `Tình trạng trưng bày (bản demo): ${status}`,
    onDisplay: "Đang trưng bày (bản demo)",
    zooHeading: "Thông tin nuôi tại các sở thú trên toàn quốc",
    zooRow: (name, location, date) => `${name} — ${location} (kiểm tra nguồn: ${date})`,
    map: "Xem vị trí trên bản đồ ↗",
    source: "Nguồn thông tin nuôi ↗",
    noRecords: "Hồ sơ của sở thú thật sẽ được đăng sau khi kiểm tra nguồn chính thức.",
    wikipedia: "Xem chi tiết trên Wikipedia ↗",
    uenoName: "Sở thú Ueno (Vườn thú Ueno, Tokyo)",
    uenoLocation: "9-83 Công viên Ueno, quận Taito, Tokyo"
  }
};
const text = () => CARD_TEXT[lang()] || CARD_TEXT.ja;

const displayArea = (animal) => {
  const isWinter = new Date().getMonth() < 5 || new Date().getMonth() > 8;
  return isWinter && animal.winterArea ? animal.winterArea : animal.area;
};

function render() {
  const current = lang();
  const ui = text();
  const query = searchInput.value.trim().toLocaleLowerCase("ja");
  const matches = animalCatalog.filter((animal) => {
    if (activeCategory !== "all" && animal.category !== activeCategory) return false;
    const names = animalNamesI18n[animal.name] || {};
    const searchable = [
      animal.name,
      animal.wiki,
      names.en,
      names["zh-CN"],
      names.ko,
      names.th,
      names.vi,
      ...(animal.aliases || [])
    ]
      .filter(Boolean)
      .join(" ")
      .toLocaleLowerCase("ja");
    return searchable.includes(query);
  });

  const categoryName =
    activeCategory === "all"
      ? ""
      : (categoryLabelsI18n[activeCategory] || {})[current] || activeCategory;
  resultCount.textContent = ui.count(matches.length, categoryName);
  results.replaceChildren();
  if (!matches.length) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = ui.empty;
    results.append(empty);
    return;
  }

  for (const animal of matches) {
    const card = document.createElement("article");
    card.className = "animal-card";
    const heading = document.createElement("div");
    heading.className = "animal-title";
    const name = document.createElement("h2");
    name.textContent = animalDisplayName(animal.name, current);
    const category = document.createElement("span");
    category.className = "tag";
    category.textContent =
      (categoryLabelsI18n[animal.category] || {})[current] || animal.category;
    heading.append(name, category);

    const area = document.createElement("p");
    area.className = "animal-area";
    area.textContent = ui.area(areaDisplayName(displayArea(animal), current));
    const status = document.createElement("p");
    status.className = "animal-status";
    status.textContent = animal.status
      ? ui.status(statusDisplayName(animal.status, current))
      : ui.onDisplay;

    const zoos = document.createElement("div");
    zoos.className = "zoo-block";
    const zooHeading = document.createElement("strong");
    zooHeading.textContent = ui.zooHeading;
    zoos.append(zooHeading);
    const confirmedZoos = animal.zoos || [];
    if (confirmedZoos.length) {
      for (const zoo of confirmedZoos) {
        const row = document.createElement("p");
        row.className = "zoo-info";
        // 上野動物園は固有名詞として言語別表記を用意し、住所も言語別に表示する
        const zooName = zoo.name.startsWith("上野動物園") ? ui.uenoName : zoo.name;
        const zooLocation = zoo.name.startsWith("上野動物園")
          ? ui.uenoLocation
          : zoo.location;
        row.textContent = ui.zooRow(zooName, zooLocation, zoo.verifiedAt);
        const mapLink = document.createElement("a");
        mapLink.className = "animal-link";
        mapLink.href = zoo.mapUrl;
        mapLink.target = "_blank";
        mapLink.rel = "noopener noreferrer";
        mapLink.textContent = ui.map;
        const source = document.createElement("a");
        source.className = "animal-link";
        source.href = zoo.sourceUrl;
        source.target = "_blank";
        source.rel = "noopener noreferrer";
        source.textContent = ui.source;
        zoos.append(row, mapLink, document.createTextNode("　"), source);
      }
    } else {
      const noRecords = document.createElement("p");
      noRecords.className = "zoo-info";
      noRecords.textContent = ui.noRecords;
      zoos.append(noRecords);
    }

    const guide = animalGuideI18n[animal.name];
    let guideBlock = null;
    if (guide) {
      guideBlock = document.createElement("div");
      guideBlock.className = "guide-block";
      const desc = document.createElement("p");
      desc.className = "animal-description";
      desc.textContent = guide.desc[current] || guide.desc.ja;
      const habitatHeading = document.createElement("strong");
      habitatHeading.textContent = habitatUiText.heading[current] || habitatUiText.heading.ja;
      const mapWrap = document.createElement("div");
      mapWrap.className = "habitat-map";
      mapWrap.innerHTML = habitatMapSvg(guide.habitatCountries, current, guide.habitatFocus, false);
      const note = document.createElement("p");
      note.className = "habitat-note";
      const regionNames = guide.habitat.map((key) => (habitatRegionLabels[key] || {})[current] || key).join(" / ");
      note.textContent = `${regionNames} — ${guide.habitatNote[current] || guide.habitatNote.ja} ${habitatUiText.mapNote[current] || habitatUiText.mapNote.ja}`;
      guideBlock.append(desc, habitatHeading, mapWrap, note);
    }

    const wikipedia = document.createElement("a");
    wikipedia.className = "animal-link";
    // 選択言語のWikipedia記事がある場合はそちらへ、なければ日本語版へ
    const wikiTitles = (animalNamesI18n[animal.name] || {}).wiki || {};
    const wikiLang = current === "zh-CN" ? "zh" : current;
    if (current !== "ja" && wikiTitles[current]) {
      wikipedia.href = `https://${wikiLang}.wikipedia.org/wiki/${encodeURIComponent(wikiTitles[current])}`;
    } else {
      wikipedia.href = `https://ja.wikipedia.org/wiki/${encodeURIComponent(animal.wiki)}`;
    }
    wikipedia.target = "_blank";
    wikipedia.rel = "noopener noreferrer";
    wikipedia.textContent = ui.wikipedia;
    card.append(heading, area, status, ...(guideBlock ? [guideBlock] : []), zoos, wikipedia);
    results.append(card);
  }
}

for (const button of filterButtons) {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    for (const filter of filterButtons) {
      filter.setAttribute("aria-pressed", String(filter === button));
    }
    render();
  });
}
searchInput.addEventListener("input", render);
window.addEventListener("aoba-language-change", render);
// 地図の国境パス定義を1回だけDOMに入れる（カードごとの重複を避ける）
const habitatDefs = document.createElement("div");
habitatDefs.innerHTML = habitatMapDefsSvg();
document.body.append(habitatDefs);
render();
