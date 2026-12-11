import { animalCatalog } from "./animal-data.js";

const config = window.AOBA_SUPABASE_CONFIG || {};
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
  setStatus(questionStatus, "質問受付に接続できません。Supabase設定とネットワークを確認してください。", true);
  setStatus(answerStatus, "公開済みの回答を読み込めませんでした。", true);
  document.getElementById("submitQuestion").disabled = true;
}

function renderKeeperOptions(keepers) {
  keeperSelect.replaceChildren(new Option("担当候補を選んでください", ""));
  for (const keeper of keepers) {
    keeperNames.set(keeper.id, `${keeper.display_name}さん — ${keeper.specialty}`);
    keeperSelect.add(new Option(keeperNames.get(keeper.id), keeper.id));
  }
}

function renderAnswers(items) {
  answerList.replaceChildren();
  if (!items.length) {
    appendText(answerList, "p", "muted", "公開済みの回答はまだありません。");
    return;
  }
  for (const item of items) {
    const article = document.createElement("article");
    article.className = "answer-item";
    appendText(article, "h3", "", item.animal_name || "動物についての質問");
    appendText(article, "p", "muted", `${keeperNames.get(item.preferred_keeper_id) || "担当飼育員"} / ${new Date(item.created_at).toLocaleDateString("ja-JP")}`);
    appendText(article, "p", "", `質問：${item.question}`);
    appendText(article, "p", "", `回答：${item.reply}`);
    answerList.append(article);
  }
}

async function loadAnswers() {
  setStatus(answerStatus, "回答を読み込んでいます…");
  const { data, error } = await supabase
    .from("questions")
    .select("id,animal_name,question,reply,created_at,preferred_keeper_id")
    .eq("status", "answered")
    .order("created_at", { ascending: false })
    .limit(30);
  if (error) {
    console.error("Failed to load published questions:", error);
    setStatus(answerStatus, "公開済みの回答を読み込めませんでした。時間をおいて再度お試しください。", true);
    return;
  }
  renderAnswers(data || []);
  setStatus(answerStatus, "");
}

async function loadStaffQuestions() {
  if (!currentKeeperId) return;
  setStatus(staffStatus, "担当質問を読み込んでいます…");
  const { data, error } = await supabase
    .from("questions")
    .select("id,animal_name,question,reply,status,created_at")
    .eq("preferred_keeper_id", currentKeeperId)
    .order("created_at", { ascending: true })
    .limit(100);
  if (error) {
    console.error("Failed to load keeper questions:", error);
    setStatus(staffStatus, "担当質問を読み込めませんでした。アクセス権限を確認してください。", true);
    return;
  }
  pendingList.replaceChildren();
  const unanswered = (data || []).filter((item) => item.status === "pending");
  if (!unanswered.length) appendText(pendingList, "p", "muted", "未回答の質問はありません。");
  for (const item of unanswered) {
    const article = document.createElement("article");
    article.className = "pending-item";
    appendText(article, "h3", "", item.animal_name || "動物についての質問");
    appendText(article, "p", "muted", new Date(item.created_at).toLocaleString("ja-JP"));
    appendText(article, "p", "", item.question);
    const reply = document.createElement("textarea");
    reply.maxLength = 2000;
    reply.required = true;
    reply.setAttribute("aria-label", "質問への返信");
    reply.placeholder = "回答を入力してください（2,000文字以内）";
    const send = document.createElement("button");
    send.className = "button";
    send.type = "button";
    send.textContent = "回答を公開";
    send.addEventListener("click", async () => {
      const text = reply.value.trim();
      if (text.length < 2) {
        setStatus(staffStatus, "回答を2文字以上入力してください。", true);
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
        setStatus(staffStatus, "回答を保存できませんでした。権限と通信状況を確認してください。", true);
        send.disabled = false;
        return;
      }
      setStatus(staffStatus, "回答を公開しました。");
      await Promise.all([loadStaffQuestions(), loadAnswers()]);
    });
    const decline = document.createElement("button");
    decline.className = "button button-secondary";
    decline.type = "button";
    decline.textContent = "非公開にする";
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
        setStatus(staffStatus, "質問を非公開にできませんでした。権限と通信状況を確認してください。", true);
        decline.disabled = false;
        return;
      }
      setStatus(staffStatus, "質問を非公開にしました。");
      await loadStaffQuestions();
    });
    article.append(reply, send, decline);
    pendingList.append(article);
  }
  setStatus(staffStatus, `${unanswered.length}件の未回答質問があります。`);
}

async function refreshStaffSession() {
  const { data, error } = await supabase.auth.getSession();
  if (error) {
    console.error("Failed to read staff session:", error);
    setStatus(staffLoginStatus, "ログイン状態を確認できませんでした。", true);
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
    setStatus(staffLoginStatus, "このアカウントには飼育員権限がありません。管理者に登録を依頼してください。", true);
    return;
  }
  currentKeeperId = profile.keeper_id;
  document.getElementById("staffWelcome").textContent = keeperNames.get(currentKeeperId) || "飼育員";
  staffLogin.hidden = true;
  staffDashboard.hidden = false;
  await loadStaffQuestions();
}

for (const animal of animalCatalog) {
  animalSelect.add(new Option(animal.name, animal.name));
}
for (const [id, name, specialty] of keeperCandidates) {
  keeperNames.set(id, `${name}さん — ${specialty}`);
}

staffToggle.addEventListener("click", () => {
  const willOpen = staffPanel.hidden;
  staffPanel.hidden = !willOpen;
  staffToggle.setAttribute("aria-expanded", String(willOpen));
});

questionForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!supabase) {
    setStatus(questionStatus, "質問受付はまだ準備中です。Supabaseの初期設定が必要です。", true);
    return;
  }
  if (document.getElementById("website").value) {
    setStatus(questionStatus, "投稿を受け付けられませんでした。", true);
    return;
  }
  submitButton.disabled = true;
  setStatus(questionStatus, "質問を送信しています…");
  const payload = {
    animal_name: animalSelect.value || null,
    question: document.getElementById("questionText").value.trim(),
    preferred_keeper_id: keeperSelect.value
  };
  const { error } = await supabase.from("questions").insert(payload);
  if (error) {
    console.error("Question submission failed:", error);
    setStatus(questionStatus, "質問を送信できませんでした。入力内容と通信状況を確認してください。", true);
    submitButton.disabled = false;
    return;
  }
  questionForm.reset();
  setStatus(questionStatus, "質問を受け付けました。飼育員が内容を確認してから、回答を公開します。");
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
    setStatus(staffLoginStatus, "ログインできませんでした。アカウント情報をご確認ください。", true);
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
    setStatus(staffStatus, "ログアウトできませんでした。再度お試しください。", true);
    return;
  }
  await refreshStaffSession();
});

async function initialize() {
  renderKeeperOptions(keeperCandidates.map(([id, display_name, specialty]) => ({ id, display_name, specialty })));
  if (!config.url || !config.anonKey) {
    setStatus(questionStatus, "質問の保存・共有を有効にするには、Supabaseプロジェクトの設定が必要です。");
    setStatus(answerStatus, "Supabase設定後、飼育員が公開した回答を表示します。");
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
