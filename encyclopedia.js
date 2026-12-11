import { animalCatalog, categoryLabels } from "./animal-data.js";

const searchInput = document.getElementById("animalSearch");
const results = document.getElementById("animalResults");
const resultCount = document.getElementById("resultCount");
const filterButtons = [...document.querySelectorAll("[data-category]")];
let activeCategory = "all";

const displayArea = (animal) => {
  const isWinter = new Date().getMonth() < 5 || new Date().getMonth() > 8;
  return isWinter && animal.winterArea ? animal.winterArea : animal.area;
};

function render() {
  const query = searchInput.value.trim().toLocaleLowerCase("ja");
  const matches = animalCatalog.filter((animal) => {
    if (activeCategory !== "all" && animal.category !== activeCategory) return false;
    const searchable = [animal.name, animal.wiki, ...(animal.aliases || [])].join(" ").toLocaleLowerCase("ja");
    return searchable.includes(query);
  });

  resultCount.textContent = `${matches.length}種を表示${activeCategory === "all" ? "" : `（${categoryLabels[activeCategory]}）`}`;
  results.replaceChildren();
  if (!matches.length) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "条件に一致する動物は見つかりませんでした。";
    results.append(empty);
    return;
  }

  for (const animal of matches) {
    const card = document.createElement("article");
    card.className = "animal-card";
    const heading = document.createElement("div");
    heading.className = "animal-title";
    const name = document.createElement("h2");
    name.textContent = animal.name;
    const category = document.createElement("span");
    category.className = "tag";
    category.textContent = categoryLabels[animal.category];
    heading.append(name, category);

    const area = document.createElement("p");
    area.className = "animal-area";
    area.textContent = `あおば丘動物園（架空設定）：${displayArea(animal)}`;
    const status = document.createElement("p");
    status.className = "animal-status";
    status.textContent = animal.status ? `展示状況（デモ設定）：${animal.status}` : "展示中（デモ設定）";

    const zoos = document.createElement("div");
    zoos.className = "zoo-block";
    const zooHeading = document.createElement("strong");
    zooHeading.textContent = "全国の動物園での飼育情報";
    zoos.append(zooHeading);
    const confirmedZoos = animal.zoos || [];
    if (confirmedZoos.length) {
      for (const zoo of confirmedZoos) {
        const row = document.createElement("p");
        row.className = "zoo-info";
        row.textContent = `${zoo.name} — ${zoo.location}（飼育種出典確認：${zoo.verifiedAt}）`;
        const mapLink = document.createElement("a");
        mapLink.className = "animal-link";
        mapLink.href = zoo.mapUrl;
        mapLink.target = "_blank";
        mapLink.rel = "noopener noreferrer";
        mapLink.textContent = "地図で場所を見る ↗";
        const source = document.createElement("a");
        source.className = "animal-link";
        source.href = zoo.sourceUrl;
        source.target = "_blank";
        source.rel = "noopener noreferrer";
        source.textContent = "飼育情報の出典 ↗";
        zoos.append(row, mapLink, document.createTextNode("　"), source);
      }
    } else {
      const noRecords = document.createElement("p");
      noRecords.className = "zoo-info";
      noRecords.textContent = "実在園での飼育記録は、公式出典の確認後に掲載します。";
      zoos.append(noRecords);
    }

    const wikipedia = document.createElement("a");
    wikipedia.className = "animal-link";
    wikipedia.href = `https://ja.wikipedia.org/wiki/${encodeURIComponent(animal.wiki)}`;
    wikipedia.target = "_blank";
    wikipedia.rel = "noopener noreferrer";
    wikipedia.textContent = "Wikipediaで詳しく見る ↗";
    card.append(heading, area, status, zoos, wikipedia);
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
render();
