import { animalCatalog, animalDisplayName, areaDisplayName } from "./animal-data.js";
const lang = () => (window.__aobaLang ? window.__aobaLang() : "ja");

const config = window.AOBA_SUPABASE_CONFIG || {};
const t = (key) => (window.__aobaT ? window.__aobaT(key) : key);

const questionForm = document.getElementById("questionForm");
const questionStatus = document.getElementById("questionStatus");
const answerList = document.getElementById("answerList");
const answerStatus = document.getElementById("answerStatus");
const animalSelect = document.getElementById("animalName");
const keeperSelect = document.getElementById("keeperId");
const submitButton = document.getElementById("submitQuestion");
const staffToggle = document.getElementById("staffToggle");
const staffPanel = document.getElementById("staffPanel");
const staffLogin = document.getElementById("staffLogin");
const staffDashboard = document.getElementById("staffDashboard");
const staffLoginStatus = document.getElementById("staffLoginStatus");
const staffStatus = document.getElementById("staffStatus");
const pendingList = document.getElementById("pendingList");
const keeperNames = new Map();
let supabase;
let currentKeeperId;

const specialtyText = {
  "さとやまの森（日本の動物・鳥類・両生類）": {
    en: "Satoyama Forest (Japanese animals, birds, amphibians)",
    "zh-CN": "里山森林（日本动物・鸟类・两栖类）",
    ko: "사토야마 숲 (일본 동물・조류・양서류)",
    th: "ป่าซาโตยามะ (สัตว์ญี่ปุ่น นก สัตว์สะเทินน้ำสะเทินบก)",
    vi: "Rừng Satoyama (động vật Nhật Bản, chim, lưỡng cư)"
  },
  "アフリカ草原（大型草食動物・鳥類）": {
    en: "African Savanna (large herbivores, birds)",
    "zh-CN": "非洲草原（大型草食动物・鸟类）",
    ko: "아프리카 초원 (대형 초식동물・조류)",
    th: "ทุ่งหญ้าแอฟริกา (สัตว์กินพืชขนาดใหญ่ นก)",
    vi: "Thảo nguyên châu Phi (động vật ăn cỏ lớn, chim)"
  },
  "アジアの森と湿地（水辺の動物）": {
    en: "Asian Forest & Wetland (waterside animals)",
    "zh-CN": "亚洲森林与湿地（水边动物）",
    ko: "아시아 숲과 습지 (물가 동물)",
    th: "ป่าและพื้นที่ชุ่มน้ำเอเชีย (สัตว์ริมน้ำ)",
    vi: "Rừng và đất ngập nước châu Á (động vật ven nước)"
  },
  "熱帯館・小獣館（小型哺乳類・爬虫類）": {
    en: "Tropical House & Small Mammal House (small mammals, reptiles)",
    "zh-CN": "热带馆・小兽馆（小型哺乳类・爬行类）",
    ko: "열대관・소동물관 (소형 포유류・파충류)",
    th: "อาคารเขตร้อนและสัตว์เล็ก (สัตว์เลี้ยงลูกด้วยนมขนาดเล็ก สัตว์เลื้อยคลาน)",
    vi: "Nhà nhiệt đới & thú nhỏ (thú nhỏ, bò sát)"
  },
  "ふれあい広場（家畜・小動物）": {
    en: "Petting Plaza (livestock, small animals)",
    "zh-CN": "互动广场（家畜・小动物）",
    ko: "교감 광장 (가축・소동물)",
    th: "ลานสัมผัสสัตว์ (สัตว์เลี้ยงในฟาร์ม สัตว์เล็ก)",
    vi: "Quảng trường giao lưu (gia súc, động vật nhỏ)"
  },
  "猛獣の丘（大型哺乳類）": {
    en: "Predator Hill (large mammals)",
    "zh-CN": "猛兽之丘（大型哺乳类）",
    ko: "맹수 언덕 (대형 포유류)",
    th: "เนินสัตว์นักล่า (สัตว์เลี้ยงลูกด้วยนมขนาดใหญ่)",
    vi: "Đồi thú dữ (thú lớn)"
  },
  "総合案内（担当分野が分からない質問）": {
    en: "General information (if you are unsure who to ask)",
    "zh-CN": "综合咨询（不清楚该问谁时）",
    ko: "종합 안내 (담당 분야를 모를 때)",
    th: "ข้อมูลทั่วไป (เมื่อไม่แน่ใจว่าจะถามใคร)",
    vi: "Thông tin chung (khi chưa biết hỏi ai)"
  }
};
const specialtyDisplay = (specialty) => {
  const entry = specialtyText[specialty];
  return (entry && entry[lang()]) || specialty;
};

const keeperCandidates = [
  ["00000000-0000-4000-8000-000000000001", "森", "さとやまの森（日本の動物・鳥類・両生類）"],
  ["00000000-0000-4000-8000-000000000002", "中村", "アフリカ草原（大型草食動物・鳥類）"],
  ["00000000-0000-4000-8000-000000000003", "林", "アジアの森と湿地（水辺の動物）"],
  ["00000000-0000-4000-8000-000000000004", "佐藤", "熱帯館・小獣館（小型哺乳類・爬虫類）"],
  ["00000000-0000-4000-8000-000000000005", "小林", "ふれあい広場（家畜・小動物）"],
  ["00000000-0000-4000-8000-000000000006", "山本", "猛獣の丘（大型哺乳類）"],
  ["00000000-0000-4000-8000-000000000007", "広報", "総合案内（担当分野が分からない質問）"]
];

function setStatus(element, message, isError = false) {
  element.textContent = message;
  element.classList.toggle("error", isError);
}

function appendText(parent, tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = text;
  parent.append(element);
  return element;
}

function showConfigurationError(error) {
  console.error("Supabase initialization failed:", error);
  setStatus(questionStatus, t("dyn_config_error"), true);
  setStatus(answerStatus, t("dyn_answers_load_failed"), true);
  document.getElementById("submitQuestion").disabled = true;
}

let currentKeepers = [];
function renderKeeperOptions(keepers) {
  currentKeepers = keepers;
  const selected = keeperSelect.value;
  keeperSelect.replaceChildren(new Option(t("dyn_keeper_choose"), ""));
  for (const keeper of keepers) {
    keeperNames.set(
      keeper.id,
      `${keeper.display_name}${t("dyn_keeper_suffix")} — ${specialtyDisplay(keeper.specialty)}`
    );
    keeperSelect.add(new Option(keeperNames.get(keeper.id), keeper.id));
  }
  keeperSelect.value = selected;
}

function renderAnswers(items) {
  answerList.replaceChildren();
  if (!items.length) {
    appendText(answerList, "p", "muted", t("dyn_no_answers"));
    return;
  }
  for (const item of items) {
    const article = document.createElement("article");
    article.className = "answer-item";
    appendText(article, "h3", "", item.animal_name ? animalDisplayName(item.animal_name, lang()) : t("dyn_about_animal"));
    appendText(article, "p", "muted", `${keeperNames.get(item.preferred_keeper_id) || t("dyn_keeper_default")} / ${new Date(item.created_at).toLocaleDateString(lang() === "zh-CN" ? "zh-CN" : lang())}`);
    appendText(article, "p", "", `${t("dyn_question_prefix")}${item.question}`);
    appendText(article, "p", "", `${t("dyn_answer_prefix")}${item.reply}`);
    answerList.append(article);
  }
}

async function loadAnswers() {
  setStatus(answerStatus, t("dyn_loading_answers"));
  const { data, error } = await supabase
    .from("questions")
    .select("id,animal_name,question,reply,created_at,preferred_keeper_id")
    .eq("status", "answered")
    .order("created_at", { ascending: false })
    .limit(30);
  if (error) {
    console.error("Failed to load published questions:", error);
    setStatus(answerStatus, t("dyn_answers_failed_retry"), true);
    return;
  }
  renderAnswers(data || []);
  setStatus(answerStatus, "");
}

async function loadStaffQuestions() {
  if (!currentKeeperId) return;
  setStatus(staffStatus, t("dyn_loading_staff"));
  const { data, error } = await supabase
    .from("questions")
    .select("id,animal_name,question,reply,status,created_at")
    .eq("preferred_keeper_id", currentKeeperId)
    .order("created_at", { ascending: true })
    .limit(100);
  if (error) {
    console.error("Failed to load keeper questions:", error);
    setStatus(staffStatus, t("dyn_staff_load_failed"), true);
    return;
  }
  pendingList.replaceChildren();
  const unanswered = (data || []).filter((item) => item.status === "pending");
  if (!unanswered.length) appendText(pendingList, "p", "muted", t("dyn_no_pending"));
  for (const item of unanswered) {
    const article = document.createElement("article");
    article.className = "pending-item";
    appendText(article, "h3", "", item.animal_name ? animalDisplayName(item.animal_name, lang()) : t("dyn_about_animal"));
    appendText(article, "p", "muted", new Date(item.created_at).toLocaleString(lang() === "zh-CN" ? "zh-CN" : lang()));
    appendText(article, "p", "", item.question);
    const reply = document.createElement("textarea");
    reply.maxLength = 2000;
    reply.required = true;
    reply.setAttribute("aria-label", t("dyn_reply_aria"));
    reply.placeholder = t("dyn_reply_placeholder");
    const send = document.createElement("button");
    send.className = "button";
    send.type = "button";
    send.textContent = t("dyn_publish");
    send.addEventListener("click", async () => {
      const text = reply.value.trim();
      if (text.length < 2) {
        setStatus(staffStatus, t("dyn_reply_min"), true);
        return;
      }
      send.disabled = true;
      const { error: updateError } = await supabase
        .from("questions")
        .update({ reply: text, status: "answered" })
        .eq("id", item.id)
        .eq("preferred_keeper_id", currentKeeperId)
        .select("id")
        .single();
      if (updateError) {
        console.error("Failed to publish keeper reply:", updateError);
        setStatus(staffStatus, t("dyn_reply_save_failed"), true);
        send.disabled = false;
        return;
      }
      setStatus(staffStatus, t("dyn_published"));
      await Promise.all([loadStaffQuestions(), loadAnswers()]);
    });
    const decline = document.createElement("button");
    decline.className = "button button-secondary";
    decline.type = "button";
    decline.textContent = t("dyn_hide");
    decline.style.marginLeft = "8px";
    decline.addEventListener("click", async () => {
      decline.disabled = true;
      const { error: updateError } = await supabase
        .from("questions")
        .update({ status: "rejected" })
        .eq("id", item.id)
        .eq("preferred_keeper_id", currentKeeperId)
        .select("id")
        .single();
      if (updateError) {
        console.error("Failed to hide inappropriate question:", updateError);
        setStatus(staffStatus, t("dyn_hide_failed"), true);
        decline.disabled = false;
        return;
      }
      setStatus(staffStatus, t("dyn_hidden"));
      await loadStaffQuestions();
    });
    article.append(reply, send, decline);
    pendingList.append(article);
  }
  setStatus(staffStatus, t("dyn_pending_count").replace("{n}", unanswered.length));
}

async function refreshStaffSession() {
  const { data, error } = await supabase.auth.getSession();
  if (error) {
    console.error("Failed to read staff session:", error);
    setStatus(staffLoginStatus, t("dyn_session_failed"), true);
    return;
  }
  const session = data.session;
  if (!session) {
    currentKeeperId = undefined;
    staffLogin.hidden = false;
    staffDashboard.hidden = true;
    return;
  }
  const { data: profile, error: profileError } = await supabase
    .from("staff_profiles")
    .select("keeper_id")
    .eq("user_id", session.user.id)
    .maybeSingle();
  if (profileError || !profile) {
    console.error("Staff account is not authorized:", profileError);
    await supabase.auth.signOut();
    setStatus(staffLoginStatus, t("dyn_no_permission"), true);
    return;
  }
  currentKeeperId = profile.keeper_id;
  document.getElementById("staffWelcome").textContent = keeperNames.get(currentKeeperId) || t("dyn_keeper_word");
  staffLogin.hidden = true;
  staffDashboard.hidden = false;
  await loadStaffQuestions();
}

function renderAnimalOptions() {
  const selected = animalSelect.value;
  const first = animalSelect.options[0];
  animalSelect.replaceChildren(first);
  for (const animal of animalCatalog) {
    animalSelect.add(new Option(animalDisplayName(animal.name, lang()), animal.name));
  }
  animalSelect.value = selected;
}
renderAnimalOptions();
for (const [id, name, specialty] of keeperCandidates) {
  keeperNames.set(id, `${name}${t("dyn_keeper_suffix")} — ${specialtyDisplay(specialty)}`);
}
window.addEventListener("aoba-language-change", () => {
  renderAnimalOptions();
  if (currentKeepers.length) renderKeeperOptions(currentKeepers);
});

staffToggle.addEventListener("click", () => {
  const willOpen = staffPanel.hidden;
  staffPanel.hidden = !willOpen;
  staffToggle.setAttribute("aria-expanded", String(willOpen));
});

questionForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!supabase) {
    setStatus(questionStatus, t("dyn_not_ready"), true);
    return;
  }
  if (document.getElementById("website").value) {
    setStatus(questionStatus, t("dyn_rejected"), true);
    return;
  }
  submitButton.disabled = true;
  setStatus(questionStatus, t("dyn_sending"));
  const payload = {
    animal_name: animalSelect.value || null,
    question: document.getElementById("questionText").value.trim(),
    preferred_keeper_id: keeperSelect.value
  };
  const { error } = await supabase.from("questions").insert(payload);
  if (error) {
    console.error("Question submission failed:", error);
    setStatus(questionStatus, t("dyn_send_failed"), true);
    submitButton.disabled = false;
    return;
  }
  questionForm.reset();
  setStatus(questionStatus, t("dyn_received"));
  submitButton.disabled = false;
});

staffLogin.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!supabase) return;
  const email = document.getElementById("staffEmail").value.trim();
  const password = document.getElementById("staffPassword").value;
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    console.error("Staff sign-in failed:", error);
    setStatus(staffLoginStatus, t("dyn_login_failed"), true);
    return;
  }
  document.getElementById("staffPassword").value = "";
  setStatus(staffLoginStatus, "");
  await refreshStaffSession();
});

document.getElementById("staffSignOut").addEventListener("click", async () => {
  const { error } = await supabase.auth.signOut();
  if (error) {
    console.error("Staff sign-out failed:", error);
    setStatus(staffStatus, t("dyn_signout_failed"), true);
    return;
  }
  await refreshStaffSession();
});

async function initialize() {
  renderKeeperOptions(keeperCandidates.map(([id, display_name, specialty]) => ({ id, display_name, specialty })));
  if (!config.url || !config.anonKey) {
    setStatus(questionStatus, t("dyn_setup_needed"));
    setStatus(answerStatus, t("dyn_setup_answers"));
    submitButton.disabled = true;
    return;
  }
  try {
    const { createClient } = await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm");
    supabase = createClient(config.url, config.anonKey);
    const { data, error } = await supabase.from("keepers").select("id,display_name,specialty").order("display_name");
    if (error) throw error;
    renderKeeperOptions(data || []);
    await loadAnswers();
    await refreshStaffSession();
  } catch (error) {
    showConfigurationError(error);
  }
}

initialize();
