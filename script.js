const STORAGE_KEY = "life_inspiration_helper_restored_v1";

const lifeStatusOptions = [
  { label: "有点累但想出门透气", placeholder: "比如：这个周末想一个人出去走走，但不想太累", tag: "低电量" },
  { label: "想一个人待着", placeholder: "比如：想找个安静地方待一下午，不想太社交", tag: "想独处" },
  { label: "想拍点好看的", placeholder: "比如：想拍点好看的照片，但不知道去哪", tag: "出片友好" },
  { label: "想找点新鲜感", placeholder: "比如：最近有点重复，想做点小改变", tag: "新鲜感" },
  { label: "想和朋友轻松约一下", placeholder: "比如：想和朋友见一面，但不要太赶太累", tag: "朋友一起" },
  { label: "预算不高但想有仪式感", placeholder: "比如：预算不高，也想让今天有一点漂亮的小仪式", tag: "小预算" }
];

const adjustOptions = [
  { key: "softer", label: "再轻一点" },
  { key: "cheaper", label: "更省钱" },
  { key: "photo", label: "想要更出片" },
  { key: "solo", label: "更适合独处" },
  { key: "friends", label: "更适合朋友" },
  { key: "rainy", label: "雨天也可以" },
  { key: "lessWalk", label: "少走路" },
  { key: "ritual", label: "多一点仪式感" }
];

const visibilityOptions = [
  { key: "private", label: "仅自己可见", action: "保存笔记", toast: "收到啦，今天这点小小的体验已经被好好收起来了。" },
  { key: "friends", label: "指定好友可见", action: "分享给好友", toast: "收到啦，已经轻轻放到选中的好友那边。" },
  { key: "group", label: "分组可见", action: "分享给分组", toast: "收到啦，已经分享给这个小分组。" },
  { key: "followers", label: "关注我的人可见", action: "分享给关注的人", toast: "收到啦，已经分享给关注你的人。" },
  { key: "public", label: "公开发布", action: "公开发布", toast: "收到啦，这条体验已经公开发布。" },
  { key: "draft", label: "先存草稿", action: "存成草稿", toast: "收到啦，先替你放进草稿里。" }
];

const noteMoodOptions = ["轻松了一点", "有点累但还不错", "今天很安静", "想再来一次", "没完成也没关系", "有一点点变好"];
const completionOptions = ["做了一点点", "完成了一半", "基本完成", "只是收藏了想法"];
const locationOptions = ["家里", "附近小店", "公园", "书店", "路上", "朋友身边", "没写地点"];
const loadingTexts = [
  "正在把模糊想法整理成小计划...",
  "正在从小红书灵感里找几个可复刻的做法...",
  "正在帮你把今天变轻一点..."
];

const xiaohongshuNoteData = [
  note("xhs-001", "@一个人也要出门", "2天前", "一个人逛展不累的半日路线", "真的不要贪多，我这次只选了一个主展区，看完去旁边咖啡店坐了40分钟，反而比打卡三四个地方舒服。", "https://images.unsplash.com/photo-1545987796-200677ee1011?auto=format&fit=crop&w=600&q=80", ["一人出行", "不累路线", "半日计划"], "周末去哪", "一人出行"),
  note("xhs-002", "@低预算生活研究员", "1周前", "50元以内的周末回血方式", "地铁来回 8 元，咖啡 18 元，公园免费，回家路上买一束小花 15 元，整个下午都很轻。", "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80", ["低预算", "情绪回血", "可复刻"], "情绪回血", "低预算生活"),
  note("xhs-003", "@城市散步记录员", "3天前", "不赶路的城市漫游清单", "我会先找一条树多的路，再挑一家能坐下来的店。手机里只留 12 张照片，回家选 6 张就够了。", "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=600&q=80", ["城市漫游", "慢一点", "照片记录"], "周末去哪", "周末路线"),
  note("xhs-004", "@咖啡店角落", "昨天", "低电量也能去的咖啡店独处", "选不用排队的店，带一本薄书和耳机，坐 40 分钟就走。不需要假装很充实，安静一下就很好。", "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=600&q=80", ["咖啡店", "独处", "低电量"], "情绪回血", "情绪回血"),
  note("xhs-005", "@一人食小桌", "4天前", "30元以内的一人食小仪式", "便利店买饭团和热汤，回家加一个水果，用漂亮盘子装出来。不是大餐，但会觉得今天被照顾到了。", "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=600&q=80", ["一人食", "低预算", "小仪式"], "一人食", "低预算生活"),
  note("xhs-006", "@书店里躲一会儿", "5天前", "书店路线适合不想说话的下午", "先去二楼翻画册，再在附近买一杯热饮。给自己一个规则：只买一本，不把轻松变成消费压力。", "https://images.unsplash.com/photo-1526243741027-444d633d7365?auto=format&fit=crop&w=600&q=80", ["书店", "独处", "安静下午"], "周末去哪", "周末路线"),
  note("xhs-007", "@租房也有光", "2周前", "出租屋氛围角不用大改", "只换了台灯、床头布和收纳篮，花费不到 120。最有用的是先收掉杂物，房间立刻轻了很多。", "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=600&q=80", ["出租屋", "氛围角", "小预算"], "租房改造", "租房改造"),
  note("xhs-008", "@生日礼物慢慢挑", "6天前", "预算不高但很用心的生日礼物", "我会选一个日常会用到的小东西，再写三张具体小卡片。礼物不贵，但朋友说最喜欢那些被记住的细节。", "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=600&q=80", ["送礼", "低预算", "朋友生日"], "送礼灵感", "低预算生活"),
  note("xhs-009", "@新手拍照慢慢来", "今天", "新手拍照先练三个角度", "不要一开始学太多参数，先练窗边侧光、低机位、留白。每次只拍一个主题，进步会更明显。", "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=600&q=80", ["新手拍照", "留白", "光线"], "学习入门", "穿搭拍照"),
  note("xhs-010", "@衣柜清爽一点", "1周前", "新手穿搭从三套固定组合开始", "先别买一堆新衣服。找出白上衣、直筒裤、外套，固定三套能出门的组合，早上会省很多力气。", "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80", ["新手穿搭", "衣柜整理", "省力"], "新手穿搭", "穿搭拍照"),
  note("xhs-011", "@30分钟学习桌", "3天前", "学习入门别把计划写太满", "我只做三件事：找一个入门视频、记五个关键词、写一个明天能继续的问题。这样更容易真的开始。", "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80", ["学习入门", "30分钟", "开始就好"], "学习入门", "学习入门"),
  note("xhs-012", "@短途旅行不赶场", "2周前", "一天短途旅行只选一个地方", "早上出发，午后到目的地附近走走，傍晚回程。只选一个主地点，路上反而会更舒服。", "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=600&q=80", ["短途旅行", "不赶场", "低消耗"], "旅行计划", "周末路线"),
  note("xhs-013", "@低预算刷新日", "8天前", "不用花大钱也能换个心情", "换床单、整理桌面、买一支便宜花、晚上泡脚。预算 60 左右，但房间和人都会松下来。", "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80", ["低预算", "生活刷新", "居家"], "情绪回血", "情绪回血"),
  note("xhs-014", "@睡前把灯调暗", "5天前", "睡前30分钟情绪回血", "关掉大灯，只留台灯。热水洗脸，写一句今天舒服的瞬间。没发生大事也可以，今天平安就很好。", "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=600&q=80", ["睡前", "情绪回血", "安静"], "情绪回血", "情绪回血"),
  note("xhs-015", "@房间慢慢变好看", "1个月前", "房间氛围感先从一个角落开始", "不要一次改全屋，先选床头或书桌。清空、加灯、放一张照片，拍照看起来就会干净很多。", "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80", ["房间氛围", "小角落", "可复刻"], "租房改造", "租房改造")
];

let appState = loadState();

const dom = {
  form: document.querySelector("#inspirationForm"),
  input: document.querySelector("#ideaInput"),
  lifeStatusPills: document.querySelector("#lifeStatusPills"),
  generateButton: document.querySelector("#generateButton"),
  loadingPanel: document.querySelector("#loadingPanel"),
  loadingText: document.querySelector("#loadingText"),
  resultSection: document.querySelector("#resultSection"),
  resultJudgement: document.querySelector("#resultJudgement"),
  plansGrid: document.querySelector("#plansGrid"),
  adjustActions: document.querySelector("#adjustActions"),
  regenerateButton: document.querySelector("#regenerateButton"),
  undoButton: document.querySelector("#undoButton"),
  historyButton: document.querySelector("#historyButton"),
  savedButton: document.querySelector("#savedButton"),
  notesButton: document.querySelector("#notesButton"),
  savedPlansList: document.querySelector("#savedPlansList"),
  historyList: document.querySelector("#historyList"),
  experienceNotesList: document.querySelector("#experienceNotesList"),
  noteFilters: document.querySelector("#noteFilters"),
  noteImageInput: document.querySelector("#noteImageInput"),
  customAdjustToggle: document.querySelector("#customAdjustToggle"),
  customAdjustBox: document.querySelector("#customAdjustBox"),
  customAdjustInput: document.querySelector("#customAdjustInput"),
  applyCustomAdjust: document.querySelector("#applyCustomAdjust"),
  endTodayButton: document.querySelector("#endTodayButton"),
  endSection: document.querySelector("#endSection"),
  againButton: document.querySelector("#againButton"),
  exitButton: document.querySelector("#exitButton"),
  heroCard: document.querySelector(".hero-card"),
  toastStack: document.querySelector("#toastStack")
};

init();

function init() {
  renderPills();
  renderAdjustActions();
  renderNoteFilters();
  bindEvents();
  hydrate();
}

function defaultState() {
  return {
    currentInput: "",
    selectedLifeStatus: lifeStatusOptions[0].label,
    generatedPlans: [],
    savedPlans: [],
    historyRecords: [],
    checklistState: {},
    experienceNotes: [],
    noteDrafts: {},
    undoStack: [],
    resultMode: "idle",
    judgement: "",
    selectedPlanId: "",
    activeNoteFilter: "all",
    activeImagePlanId: ""
  };
}

function loadState() {
  try {
    return { ...defaultState(), ...JSON.parse(localStorage.getItem(STORAGE_KEY)) };
  } catch {
    return defaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  renderChromeStatus();
}

function snapshot() {
  const data = clone(appState);
  data.undoStack = [];
  return data;
}

function pushUndo() {
  appState.undoStack.push(snapshot());
  appState.undoStack = appState.undoStack.slice(-30);
  saveState();
}

function hydrate() {
  dom.input.value = appState.currentInput || "";
  renderPills();
  renderResults();
  renderSavedPlans();
  renderHistory();
  renderExperienceNotes();
  renderChromeStatus();
}

function bindEvents() {
  dom.form.addEventListener("submit", handleGenerate);
  dom.regenerateButton.addEventListener("click", () => runGeneration(true));
  dom.lifeStatusPills.addEventListener("click", (event) => {
    const button = event.target.closest("[data-life-status]");
    if (!button) return;
    pushUndo();
    appState.selectedLifeStatus = button.dataset.lifeStatus;
    const status = getLifeStatus();
    dom.input.value = promptFromStatus(status);
    appState.currentInput = dom.input.value;
    saveState();
    renderPills();
    runGeneration(false);
  });
  dom.adjustActions.addEventListener("click", (event) => {
    const button = event.target.closest("[data-adjust]");
    if (button) adjustPlans(button.dataset.adjust);
  });
  dom.plansGrid.addEventListener("click", handlePlanClick);
  dom.plansGrid.addEventListener("change", handlePlanChange);
  dom.plansGrid.addEventListener("input", handlePlanInput);
  dom.undoButton.addEventListener("click", undo);
  dom.savedPlansList.addEventListener("click", handleSavedClick);
  dom.historyList.addEventListener("click", handleHistoryClick);
  dom.experienceNotesList.addEventListener("click", handleGlobalNoteClick);
  dom.experienceNotesList.addEventListener("input", handleGlobalNoteInput);
  dom.noteFilters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-note-filter]");
    if (!button) return;
    appState.activeNoteFilter = button.dataset.noteFilter;
    saveState();
    renderNoteFilters();
    renderExperienceNotes();
  });
  dom.noteImageInput.addEventListener("change", handleImageUpload);
  dom.customAdjustToggle.addEventListener("click", () => dom.customAdjustBox.classList.toggle("is-hidden"));
  dom.applyCustomAdjust.addEventListener("click", applyCustomAdjust);
  dom.endTodayButton.addEventListener("click", showEndPage);
  dom.againButton.addEventListener("click", restartFromEnd);
  dom.exitButton.addEventListener("click", () => showToast("今天就先到这里，记得让自己松一点。"));
  document.querySelectorAll("[data-drawer]").forEach((button) => button.addEventListener("click", () => openDrawer(button.dataset.drawer)));
  document.querySelectorAll("[data-close-drawer]").forEach((button) => button.addEventListener("click", closeDrawers));
  document.querySelectorAll(".drawer").forEach((drawer) => drawer.addEventListener("click", (event) => {
    if (event.target === drawer) closeDrawers();
  }));
}

function renderPills() {
  dom.lifeStatusPills.innerHTML = lifeStatusOptions.map((item) => `<button class="pill ${appState.selectedLifeStatus === item.label ? "is-active" : ""}" type="button" data-life-status="${escapeAttr(item.label)}">${item.label}</button>`).join("");
  dom.input.placeholder = getLifeStatus().placeholder;
}

function renderAdjustActions() {
  dom.adjustActions.innerHTML = adjustOptions.map((item) => `<button class="mini-button" type="button" data-adjust="${item.key}">${item.label}</button>`).join("");
}

function renderNoteFilters() {
  const filters = [{ key: "all", label: "全部" }, ...visibilityOptions];
  dom.noteFilters.innerHTML = filters.map((item) => `<button class="pill ${appState.activeNoteFilter === item.key ? "is-active" : ""}" type="button" data-note-filter="${item.key}">${item.label}</button>`).join("");
}

function renderChromeStatus() {
  dom.undoButton.disabled = appState.undoStack.length === 0;
  dom.historyButton.innerHTML = `生成记录${badge(appState.historyRecords.length)}`;
  dom.savedButton.innerHTML = `灵感盒子${badge(appState.savedPlans.length)}`;
  dom.notesButton.innerHTML = `今日体验${badge(appState.experienceNotes.length)}`;
}

function badge(count) {
  return count ? `<span class="count-badge">${count}</span>` : "";
}

function handleGenerate(event) {
  event.preventDefault();
  runGeneration(false);
}

function runGeneration(regen) {
  const input = dom.input.value.trim();
  if (!input) {
    showToast("先告诉我你想解决什么小问题");
    return;
  }
  pushUndo();
  appState.selectedPlanId = "";
  appState.currentInput = input;
  appState.resultMode = "loading";
  dom.loadingText.textContent = random(loadingTexts);
  dom.loadingPanel.classList.remove("is-hidden");
  dom.resultSection.classList.add("is-hidden");
  dom.generateButton.disabled = true;
  dom.generateButton.classList.add("is-loading");
  window.setTimeout(() => {
    const notes = fetchXiaohongshuNotes(input);
    appState.generatedPlans = generateInspirationPlans(input, notes, regen ? "regen" : "");
    appState.judgement = chooseJudgement(input);
    appState.resultMode = "ready";
    addHistory(regen ? "重新生成方案" : "生成方案", appState.generatedPlans[0], []);
    dom.loadingPanel.classList.add("is-hidden");
    dom.generateButton.disabled = false;
    dom.generateButton.classList.remove("is-loading");
    saveState();
    renderResults();
    renderHistory();
    showToast(regen ? "换好了一组新的灵感" : "整理好了，挑一个轻一点的开始吧");
  }, 650);
}

function promptFromStatus(status) {
  return status.placeholder.replace(/^比如：/, "");
}

function fetchXiaohongshuNotes(query) {
  const inferredCategory = inferCategory(query);
  const text = `${query} ${appState.selectedLifeStatus}`;
  return xiaohongshuNoteData
    .map((noteItem) => {
      const hay = [noteItem.title, noteItem.excerpt, noteItem.relatedCategory, noteItem.noteType, ...noteItem.tags].join(" ");
      let score = noteItem.relatedCategory === inferredCategory ? 4 : 0;
      text.split(/\s+|，|。|、/).filter(Boolean).forEach((word) => {
        if (hay.includes(word)) score += 1;
      });
      return { ...noteItem, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 8);
}

function inferCategory(input) {
  const text = `${input} ${appState.selectedLifeStatus}`;
  if (/拍|照片|出片|好看/.test(text)) return "学习入门";
  if (/预算|低成本|省钱|仪式感/.test(text)) return "情绪回血";
  if (/朋友|礼物|生日/.test(text)) return "送礼灵感";
  if (/租房|房间|改造|家/.test(text)) return "租房改造";
  if (/安静|独处|一个人/.test(text)) return "周末去哪";
  return "周末去哪";
}

function generateInspirationPlans(input, notes, adjustType) {
  const status = getLifeStatus();
  const templates = getTemplates(input);
  const order = adjustType === "regen" ? [1, 2, 0] : [0, 1, 2];
  return order.map((templateIndex, index) => {
    const base = clone(templates[templateIndex]);
    const plan = applyAdjustment(base, adjustType);
    return {
      ...plan,
      id: createId("plan"),
      styleLabel: getStyleLabel(index, adjustType),
      moodTags: [...new Set([status.tag, ...plan.moodTags])],
      relatedNotes: pickNotes(notes, plan, index),
      isExpanded: false,
      timeMode: "loose",
      tuningTrail: adjustType && !["regen"].includes(adjustType) ? [adjustType] : [],
      justTuned: false
    };
  });
}

function getTemplates(input) {
  const common = {
    traps: ["不要把周末安排成另一个工作日", "不要为了拍照去人挤人的地方", "状态一般时，不要安排太多需要社交的项目", "预算有限时先查菜单和交通时间"],
    timePlan: { "午后": "完成一个小重点", "傍晚": "整理照片或写一句记录", "睡前": "保存今日体验笔记" }
  };
  const isHome = /租房|房间|改造|家|居家/.test(input);
  const isGift = /礼物|生日|朋友|送/.test(input);
  if (isHome) {
    return [
      planBase("新手也能复刻的出租屋氛围角", "适合想改造房间但不想花太多钱的人", "80-160元", "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=900&q=80", ["想变精致", "小预算"], ["只选一个角落，不一次改完整个房间", "先清空台面，再考虑买东西", "用灯光和布料增加温柔感"], ["选床头、书桌或窗边中的一个角落", "先收掉桌面上 10 件杂物", "买一盏小灯或一块布", "用手机拍一张正面图"], ["台灯", "收纳篮", "床头布"], { "交通": "0元", "餐饮": "0元", "门票": "0元", "其他": "80-160元" }, common.traps, common.timePlan, ["租房改造"]),
      planBase("房间小角落刷新日", "适合不想大动干戈但想换个心情的人", "0-80元", "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80", ["居家", "情绪回血"], ["只整理一个最常看到的位置", "给这个角落留一盏暖一点的灯", "睡前写一句今天舒服的瞬间"], ["只整理桌面或床头", "丢掉 5 个用不到的小东西", "换一个干净杯子或床品"], ["湿巾", "台灯", "热饮"], { "交通": "0元", "餐饮": "10-25元", "门票": "0元", "其他": "0-55元" }, common.traps, common.timePlan, ["情绪回血", "租房改造"]),
      planBase("不买太多的氛围感练习", "适合想变好看但不想被消费推着走的人", "20-100元", "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80", ["想省钱", "留白"], ["先用已有物品重新摆一遍", "只补一个真正缺的小物", "拍照检查哪里还显乱"], ["收掉桌面杂物", "只买一样小物", "拍一张正面图"], ["收纳篮", "小灯", "相框"], { "交通": "0元", "餐饮": "0元", "门票": "0元", "其他": "20-100元" }, common.traps, common.timePlan, ["租房改造"])
    ];
  }
  if (isGift) {
    return [
      planBase("适合学生党的低预算生日礼物方案", "适合预算不高但想让朋友感到被记住的人", "45-100元", "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=900&q=80", ["送礼", "小预算"], ["先写下朋友最近真实用得到的东西", "礼物只选一个主物，不堆小废物", "配三张具体小卡片"], ["写下朋友最近提过的 3 个小细节", "把预算拆成主礼物和包装", "写三句具体的话"], ["小卡片", "包装纸", "主礼物"], { "交通": "0-15元", "餐饮": "0元", "门票": "0元", "其他": "45-85元" }, common.traps, common.timePlan, ["低预算生活"]),
      ...fallbackPlans(common)
    ].slice(0, 3);
  }
  return fallbackPlans(common);
}

function fallbackPlans(common) {
  return [
    planBase("低消耗城市漫游计划", "适合想出门但电量不高的人", "45-90元", "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=900&q=80", ["低电量", "想独处"], ["找一个离你不远、能坐 40 分钟的小地方", "给今天定一个很小的主题，比如“记录城市里的绿色”", "只安排一个小重点，不再额外加行程"], ["选一家离你不超过 20 分钟路程的店", "只安排一个小重点", "回家后只整理 6 张照片"], ["耳机", "水杯", "手机/相机", "舒服外套"], { "交通": "10-20元", "餐饮": "25-45元", "门票": "0元", "其他": "10-25元" }, common.traps, common.timePlan, ["周末路线", "一人出行"]),
    planBase("50元以内的一人回血路线", "适合预算有限但想过得有点漂亮的人", "30-50元", "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=900&q=80", ["小预算", "情绪回血"], ["先查一条交通方便的路线", "选一个免费公园或街区", "只买一杯饮品或一束小花"], ["把交通费用控制在 15 元以内", "提前看一眼店铺菜单", "带一个帆布袋"], ["帆布袋", "水杯", "零钱包"], { "交通": "8-15元", "餐饮": "18-28元", "门票": "0元", "其他": "10-15元" }, common.traps, common.timePlan, ["低预算生活", "情绪回血"]),
    planBase("不出远门的周末生活刷新法", "适合想改变状态但不想太用力的人", "20-80元", "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80", ["居家", "想找新鲜感"], ["清掉一个最显眼的小角落", "买一件便宜但会常用的小物", "睡前写一句今天舒服的瞬间"], ["只整理一个桌面或床头", "丢掉 5 个已经用不到的小东西", "写一句今天不用完美也可以"], ["垃圾袋", "湿巾", "台灯", "热饮"], { "交通": "0元", "餐饮": "10-25元", "门票": "0元", "其他": "20-55元" }, common.traps, common.timePlan, ["情绪回血", "低预算生活"])
  ];
}

function planBase(title, suitableFor, cost, imageUrl, moodTags, taskPoints, checklist, items, budget, traps, timePlan, noteTypes) {
  return { title, suitableFor, cost, imageUrl, moodTags, taskPoints, checklist, items, budget, traps, timePlan, noteTypes, replicateScore: 4 };
}

function applyAdjustment(plan, type) {
  if (!type || type === "regen") return plan;
  const changes = {
    softer: ["松弛版", "把计划缩到一个小动作，完成就可以收尾", "状态一般时，不需要把计划做成完整的一天"],
    cheaper: ["低预算版", "先用已有物品，今天只允许补买一样小东西", "想省钱时先看已有物品，别把新鲜感全交给购物"],
    photo: ["拍照友好版", "给今天定一个画面主题，比如光影、绿色或窗边", "拍不到喜欢的照片也没关系，先把眼睛放慢一点"],
    solo: ["独处版", "选一个不用频繁开口交流的地点或动作", "一个人出门优先选交通方便、能随时离开的地方"],
    friends: ["朋友一起版", "提前说好今天只留一个小重点，别临时加太多安排", "同行时先确认预算和体力，不要让任何人硬撑"],
    rainy: ["雨天版", "把地点换成室内或半室内，留一段不用赶路的停留时间", "雨天别安排太多转场，鞋子和回程比打卡更重要"],
    lessWalk: ["少走路版", "把路线缩成一个地点加一个休息点，走累前就停下来", "少走路不是偷懒，是让计划真的能完成"],
    ritual: ["仪式感版", "给这个小计划加一个漂亮收尾，比如一张照片、一杯热饮或一句记录", "仪式感不需要买很多东西，一个固定动作就够了"]
  }[type];
  if (!changes) return plan;
  return {
    ...plan,
    title: `${plan.title} · ${changes[0]}`,
    taskPoints: [changes[1], ...plan.taskPoints.slice(0, 2)],
    checklist: [changes[1], ...plan.checklist.slice(0, 2)],
    traps: [changes[2], ...plan.traps.slice(0, 3)],
    replicateScore: Math.min(5, plan.replicateScore + 1)
  };
}

function pickNotes(notes, plan, index) {
  const matches = notes.filter((item) => plan.noteTypes.includes(item.noteType));
  const list = matches.length ? matches : notes;
  return (list.slice(index, index + 3).length >= 2 ? list.slice(index, index + 3) : list.slice(0, 3));
}

function chooseJudgement(input) {
  if (/累|状态|回血|不想/.test(input)) return "如果状态一般，就别把计划做得太满，选一个小重点就够了。";
  if (/省钱|预算|低/.test(input)) return "你现在更适合选择近一点、便宜一点、完成感更强的方案。";
  return "这个想法可以先从轻量版本开始，不用把一天安排满。";
}

function renderResults() {
  const hasPlans = appState.generatedPlans.length && appState.resultMode === "ready";
  dom.heroCard.classList.toggle("is-hidden", hasPlans);
  dom.resultSection.classList.toggle("is-hidden", !hasPlans);
  dom.endSection.classList.add("is-hidden");
  if (!hasPlans) return;
  dom.resultJudgement.textContent = appState.judgement;
  const plansToShow = appState.selectedPlanId
    ? appState.generatedPlans.filter((plan) => plan.id === appState.selectedPlanId)
    : appState.generatedPlans;
  dom.plansGrid.innerHTML = plansToShow.map(renderPlan).join("");
}

function renderPlan(plan) {
  const checklist = appState.checklistState[plan.id] || {};
  const selected = appState.selectedPlanId === plan.id;
  return `
    <article class="plan-card ${selected ? "is-selected" : ""} ${plan.justTuned ? "is-refreshing" : ""}" data-plan-id="${plan.id}">
      <div class="plan-image"><img src="${plan.imageUrl}" alt="${escapeAttr(plan.title)}" loading="lazy"></div>
      <div class="plan-body">
        <div class="mini-tags">
          <span class="tag purple">${escapeHtml(plan.styleLabel)}</span>
          ${plan.moodTags.map((tag, index) => `<span class="tag ${tagClass(index)}">${escapeHtml(tag)}</span>`).join("")}
        </div>
        <h3>${escapeHtml(plan.title)}</h3>
        <div class="meta-line"><span>${escapeHtml(plan.suitableFor)}</span></div>
        <div class="meta-line">
          <span class="tag green">预计消耗 ${escapeHtml(plan.cost)}</span>
          <span class="tag purple">出片指数 ${Math.max(2, plan.replicateScore - 1)}/5</span>
        </div>
        <div class="dots">${Array.from({ length: 5 }, (_, index) => `<span class="dot ${index < plan.replicateScore ? "is-on" : ""}"></span>`).join("")}</div>
        <section class="detail-section compact-section">
          <h4>轻量步骤</h4>
          <ul class="plain-list">${plan.taskPoints.slice(0, 3).map((item) => `<li><span>·</span><span>${escapeHtml(item)}</span></li>`).join("")}</ul>
        </section>
        <p class="reason-text">推荐理由：${escapeHtml(plan.taskPoints[0])}，不会把今天变成另一张待办表。</p>
        <div class="composer-actions">
          <button class="secondary-button" type="button" data-select-plan="${plan.id}">${selected ? "已经选中" : "就选这个"}</button>
          <button class="mini-button" type="button" data-save-plan="${plan.id}">${isPlanSaved(plan) ? "已在灵感盒子" : "先收进灵感盒子"}</button>
          <button class="mini-button" type="button" data-toggle-plan="${plan.id}">${plan.isExpanded ? "收起细节" : "展开细节"}</button>
        </div>
        ${plan.isExpanded ? renderDetails(plan, checklist) : ""}
      </div>
    </article>
  `;
}

function renderDetails(plan, checklist) {
  return `
    <div class="detail-panel">
      <section class="detail-section">
        <h4>可以这样开始</h4>
        <ul class="plain-list">${plan.taskPoints.map((item) => `<li><span>·</span><span>${escapeHtml(item)}</span></li>`).join("")}</ul>
      </section>
      <section class="detail-section">
        <h4>时间想排多细？</h4>
        <div class="composer-actions">
          <button class="mini-button ${plan.timeMode === "loose" ? "is-active" : ""}" type="button" data-time-mode="loose" data-plan-id="${plan.id}">保留松弛版</button>
          <button class="mini-button ${plan.timeMode === "scheduled" ? "is-active" : ""}" type="button" data-time-mode="scheduled" data-plan-id="${plan.id}">帮我排具体时间</button>
        </div>
        ${plan.timeMode === "scheduled" ? renderTimePlan(plan.timePlan) : `<p class="visibility-hint">先不用把一天写满，挑一个最想做的小动作就很好。</p>`}
      </section>
      <section class="detail-section">
        <h4>做完可以勾掉</h4>
        <ul class="task-list">${plan.checklist.map((item, index) => `<li><input type="checkbox" data-check-plan="${plan.id}" data-check-index="${index}" ${checklist[index] ? "checked" : ""}><span>${escapeHtml(item)}</span></li>`).join("")}</ul>
      </section>
      <section class="detail-section"><h4>出发前带上</h4><div class="mini-tags">${plan.items.map((item) => `<span class="tag blue">${escapeHtml(item)}</span>`).join("")}</div></section>
      <section class="detail-section"><h4>预算小卡片</h4><div class="budget-grid">${Object.entries(plan.budget).map(([key, value]) => `<div class="budget-item"><strong>${escapeHtml(key)}</strong><span>${escapeHtml(value)}</span></div>`).join("")}</div></section>
      <section class="detail-section"><h4>避坑提醒</h4><ul class="plain-list">${plan.traps.slice(0, 4).map((item) => `<li><span>·</span><span>${escapeHtml(item)}</span></li>`).join("")}</ul></section>
      <section class="detail-section"><h4>大家也这样玩过</h4><div class="xhs-grid">${plan.relatedNotes.map(renderXhsNote).join("")}</div></section>
    </div>
  `;
}

function renderTimePlan(timePlan) {
  return `<div class="time-box">${Object.entries(timePlan).map(([key, value]) => `<div class="time-item"><strong>${escapeHtml(key)}</strong><p>${escapeHtml(value)}</p></div>`).join("")}</div>`;
}

function renderXhsNote(item) {
  return `
    <article class="xhs-card">
      <div class="xhs-image"><img src="${item.imageUrl}" alt="${escapeAttr(item.title)}" loading="lazy"></div>
      <div class="xhs-content">
        <div class="meta-line"><span class="tag">小红书</span><span>${escapeHtml(item.authorName)}</span><span>${escapeHtml(item.publishTime)}</span></div>
        <h4>${escapeHtml(item.title)}</h4>
        <p>${escapeHtml(item.excerpt)}</p>
        <div class="mini-tags">${item.tags.map((tag) => `<span class="tag blue">${escapeHtml(tag)}</span>`).join("")}</div>
        <a class="mini-button" href="${item.sourceUrl}" target="_blank" rel="noopener noreferrer">查看小红书笔记</a>
      </div>
    </article>
  `;
}

function renderNoteComposer(plan) {
  const draft = getDraft(plan.id);
  const visibility = visibilityOptions.find((item) => item.key === draft.visibility) || visibilityOptions[0];
  return `
    <section class="note-composer">
      <div>
        <h4>今日体验笔记</h4>
        <p class="note-help">记下今天的小瞬间，可以只给自己看，也可以分享给想分享的人。先记录，再决定要不要公开。</p>
      </div>
      <textarea rows="3" data-note-text="${plan.id}" placeholder="今天有什么小瞬间值得留下？">${escapeHtml(draft.text)}</textarea>
      <div class="composer-actions">
        <button class="mini-button" type="button" data-add-image="${plan.id}">添加图片</button>
        <button class="mini-button" type="button" data-add-voice="${plan.id}">添加一段语音</button>
      </div>
      <div class="album-row">${draft.images.map((src) => `<div class="album-image"><img src="${src}" alt="体验照片"></div>`).join("")}</div>
      <div class="voice-row">${draft.voiceClips.map((clip) => `<span class="voice-chip">${clip}</span>`).join("")}</div>
      <section class="detail-section"><h4>今天的感觉</h4><div class="pill-row">${noteMoodOptions.map((item) => `<button class="pill ${draft.moodTags.includes(item) ? "is-active" : ""}" type="button" data-note-mood="${plan.id}" data-value="${escapeAttr(item)}">${item}</button>`).join("")}</div></section>
      <section class="detail-section"><h4>完成到哪里</h4><div class="pill-row">${completionOptions.map((item) => `<button class="pill ${draft.completionStatus === item ? "is-active" : ""}" type="button" data-completion="${plan.id}" data-value="${escapeAttr(item)}">${item}</button>`).join("")}</div></section>
      <section class="detail-section"><h4>在哪里发生</h4><div class="pill-row">${locationOptions.map((item) => `<button class="pill ${draft.locationTag === item ? "is-active" : ""}" type="button" data-location="${plan.id}" data-value="${escapeAttr(item)}">${item}</button>`).join("")}</div></section>
      <section class="detail-section">
        <h4>可见范围</h4>
        <div class="visibility-options">${visibilityOptions.map((item) => `<button class="visibility-card ${draft.visibility === item.key ? "is-active" : ""}" type="button" data-visibility="${plan.id}" data-value="${item.key}"><strong>${item.label}</strong><span>${getVisibilityText(item.key)}</span></button>`).join("")}</div>
      </section>
      <p class="visibility-hint">${getVisibilityHint(draft.visibility)}</p>
      <button class="primary-button" type="button" data-save-note="${plan.id}">${visibility.action}</button>
    </section>
  `;
}

function handlePlanClick(event) {
  const select = event.target.closest("[data-select-plan]");
  const toggle = event.target.closest("[data-toggle-plan]");
  const save = event.target.closest("[data-save-plan]");
  const tune = event.target.closest("[data-tune-plan]");
  const time = event.target.closest("[data-time-mode]");
  const image = event.target.closest("[data-add-image]");
  const voice = event.target.closest("[data-add-voice]");
  const mood = event.target.closest("[data-note-mood]");
  const completion = event.target.closest("[data-completion]");
  const location = event.target.closest("[data-location]");
  const visibility = event.target.closest("[data-visibility]");
  const saveNote = event.target.closest("[data-save-note]");
  if (select) selectPlan(select.dataset.selectPlan);
  if (toggle) togglePlan(toggle.dataset.togglePlan);
  if (save) savePlan(save.dataset.savePlan);
  if (tune) tunePlan(tune.dataset.tunePlan, tune.dataset.tuneType);
  if (time) setTimeMode(time.dataset.planId, time.dataset.timeMode);
  if (image) addImage(image.dataset.addImage);
  if (voice) addVoice(voice.dataset.addVoice);
  if (mood) toggleDraftArray(mood.dataset.noteMood, "moodTags", mood.dataset.value);
  if (completion) setDraftValue(completion.dataset.completion, "completionStatus", completion.dataset.value);
  if (location) setDraftValue(location.dataset.location, "locationTag", location.dataset.value);
  if (visibility) setDraftValue(visibility.dataset.visibility, "visibility", visibility.dataset.value);
  if (saveNote) saveExperienceNote(saveNote.dataset.saveNote);
}

function handlePlanChange(event) {
  const checkbox = event.target.closest("[data-check-plan]");
  if (!checkbox) return;
  pushUndo();
  appState.checklistState[checkbox.dataset.checkPlan] ||= {};
  appState.checklistState[checkbox.dataset.checkPlan][checkbox.dataset.checkIndex] = checkbox.checked;
  saveState();
}

function handlePlanInput(event) {
  const text = event.target.closest("[data-note-text]");
  if (!text) return;
  const draft = getDraft(text.dataset.noteText);
  draft.text = text.value;
  saveState();
}

function selectPlan(planId) {
  pushUndo();
  const isCancel = appState.selectedPlanId === planId;
  appState.selectedPlanId = isCancel ? "" : planId;
  appState.generatedPlans = appState.generatedPlans.map((plan) => plan.id === planId ? { ...plan, isExpanded: !isCancel || plan.isExpanded } : plan);
  addHistory(isCancel ? "取消选中方案" : "选中方案", findPlan(planId), []);
  saveState();
  renderResults();
  showToast(isCancel ? "已取消选中，可以再看看其他灵感" : "好，就先按这张慢慢来");
}

function togglePlan(planId) {
  appState.generatedPlans = appState.generatedPlans.map((plan) => plan.id === planId ? { ...plan, isExpanded: !plan.isExpanded } : plan);
  saveState();
  renderResults();
}

function openRecordComposer(planId) {
  appState.generatedPlans = appState.generatedPlans.map((plan) => plan.id === planId ? { ...plan, isExpanded: true } : plan);
  appState.selectedPlanId = planId;
  saveState();
  renderResults();
  setTimeout(() => document.querySelector(`[data-note-text="${planId}"]`)?.focus(), 80);
  showToast("今天的小瞬间可以记在这里");
}

function tunePlan(planId, tuneType) {
  const plan = findPlan(planId);
  if (!plan) return;
  pushUndo();
  const tuned = { ...applyAdjustment(plan, tuneType), id: plan.id, isExpanded: plan.isExpanded, timeMode: plan.timeMode, relatedNotes: plan.relatedNotes, styleLabel: getStyleLabel(0, tuneType), tuningTrail: [...(plan.tuningTrail || []), tuneType], justTuned: true };
  appState.generatedPlans = appState.generatedPlans.map((item) => item.id === planId ? tuned : { ...item, justTuned: false });
  appState.selectedPlanId = planId;
  addHistory(labelForTune(tuneType), tuned, tuned.tuningTrail);
  saveState();
  renderResults();
  showToast("这张已经按你的方向调过了");
}

function adjustPlans(type) {
  if (!appState.generatedPlans.length) {
    showToast("先生成一组灵感，再慢慢调");
    return;
  }
  pushUndo();
  appState.generatedPlans = appState.generatedPlans.map((plan, index) => ({ ...applyAdjustment(plan, type), id: plan.id, isExpanded: plan.isExpanded, relatedNotes: plan.relatedNotes, styleLabel: getStyleLabel(index, type), tuningTrail: [...(plan.tuningTrail || []), type], justTuned: index === 0 }));
  addHistory(labelForTune(type), appState.generatedPlans[0], [type]);
  saveState();
  renderResults();
  showToast("已经轻轻调过了");
}

function applyCustomAdjust() {
  const text = dom.customAdjustInput.value.trim();
  if (!text) {
    showToast("写一点你想怎么调就好");
    return;
  }
  if (!appState.generatedPlans.length) {
    showToast("先生成一组灵感，再慢慢调");
    return;
  }
  pushUndo();
  appState.generatedPlans = appState.generatedPlans.map((plan, index) => ({
    ...plan,
    title: `${plan.title} · 微调版`,
    taskPoints: [`按你的想法调整：${text}`, ...plan.taskPoints.slice(0, 2)],
    checklist: [`按你的想法调整：${text}`, ...plan.checklist.slice(0, 2)],
    styleLabel: index === 0 ? "自定义打磨版" : plan.styleLabel,
    tuningTrail: [...(plan.tuningTrail || []), text],
    justTuned: index === 0
  }));
  addHistory("自定义调整", appState.generatedPlans[0], [text]);
  dom.customAdjustInput.value = "";
  dom.customAdjustBox.classList.add("is-hidden");
  saveState();
  renderResults();
  showToast("已经按你的想法轻轻调过了");
}

function setTimeMode(planId, mode) {
  appState.generatedPlans = appState.generatedPlans.map((plan) => plan.id === planId ? { ...plan, timeMode: mode } : plan);
  saveState();
  renderResults();
}

function savePlan(planId) {
  const plan = findPlan(planId);
  if (!plan) return;
  if (appState.savedPlans.some((item) => item.title === plan.title)) {
    pushUndo();
    appState.savedPlans = appState.savedPlans.filter((item) => item.title !== plan.title);
    saveState();
    renderResults();
    renderSavedPlans();
    showToast("已从灵感盒子里拿出来");
    return;
  }
  pushUndo();
  appState.savedPlans.unshift({ ...clone(plan), savedStatus: "想试试", savedAt: new Date().toISOString() });
  saveState();
  renderSavedPlans();
  showToast("已放进灵感盒子");
}

function renderSavedPlans() {
  if (!appState.savedPlans.length) {
    dom.savedPlansList.innerHTML = `<div class="empty-state">还没有收藏的灵感。看到想试试的方案，可以先放进盒子里慢慢挑。</div>`;
    return;
  }
  dom.savedPlansList.innerHTML = appState.savedPlans.map((plan) => `
    <article class="drawer-item saved-item">
      <div class="saved-thumb"><img src="${plan.imageUrl}" alt="${escapeAttr(plan.title)}" loading="lazy"></div>
      <div>
        <h3>${escapeHtml(plan.title)}</h3>
        <p>${escapeHtml(plan.taskPoints.slice(0, 2).join(" / "))}</p>
        <div class="mini-tags"><span class="tag purple">${escapeHtml(plan.savedStatus || "想试试")}</span>${plan.moodTags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}</div>
        <div class="card-tune-row">${["想试试", "已体验", "暂存"].map((status) => `<button class="mini-button ${plan.savedStatus === status ? "is-active" : ""}" type="button" data-saved-status="${plan.id}" data-status="${status}">${status}</button>`).join("")}</div>
        <div class="composer-actions"><button class="mini-button" type="button" data-open-saved="${plan.id}">打开继续调</button><button class="mini-button" type="button" data-delete-saved="${plan.id}">移出盒子</button></div>
      </div>
    </article>
  `).join("");
}

function handleSavedClick(event) {
  const status = event.target.closest("[data-saved-status]");
  const open = event.target.closest("[data-open-saved]");
  const del = event.target.closest("[data-delete-saved]");
  if (status) {
    pushUndo();
    appState.savedPlans = appState.savedPlans.map((plan) => plan.id === status.dataset.savedStatus ? { ...plan, savedStatus: status.dataset.status } : plan);
    saveState();
    renderSavedPlans();
    showToast(`已标记为「${status.dataset.status}」`);
  }
  if (open) {
    const plan = appState.savedPlans.find((item) => item.id === open.dataset.openSaved);
    if (!plan) return;
    pushUndo();
    const reopened = { ...clone(plan), id: createId("plan"), isExpanded: true };
    appState.generatedPlans = [reopened, ...appState.generatedPlans.filter((item) => item.title !== plan.title)].slice(0, 3);
    appState.resultMode = "ready";
    appState.selectedPlanId = reopened.id;
    addHistory("从灵感盒子继续", reopened, reopened.tuningTrail || []);
    saveState();
    closeDrawers();
    renderResults();
    showToast("这张灵感回到桌面上了");
  }
  if (del) {
    pushUndo();
    appState.savedPlans = appState.savedPlans.filter((plan) => plan.id !== del.dataset.deleteSaved);
    saveState();
    renderSavedPlans();
    showToast("已经移出灵感盒子");
  }
}

function renderHistory() {
  if (!appState.historyRecords.length) {
    dom.historyList.innerHTML = `<div class="empty-state">还没有生成记录，先问一个小问题吧。</div>`;
    return;
  }
  dom.historyList.innerHTML = appState.historyRecords.map((record) => `
    <article class="drawer-item">
      <div class="meta-line"><span class="tag blue">${escapeHtml(record.selectedLifeStatus || "生活灵感")}</span><span class="tag">${escapeHtml(record.action)}</span><span>${formatDate(record.createdAt)}</span></div>
      <h3>${escapeHtml(record.input)}</h3>
      <p>${record.finalPlanTitle ? `最后停在：${escapeHtml(record.finalPlanTitle)}` : escapeHtml(record.judgement)}</p>
      ${record.tuningTrail?.length ? `<div class="mini-tags">${record.tuningTrail.map((item) => `<span class="tag purple">${escapeHtml(labelForTune(item))}</span>`).join("")}</div>` : ""}
      <button class="mini-button" type="button" data-restore-history="${record.id}">恢复这一步</button>
    </article>
  `).join("");
}

function handleHistoryClick(event) {
  const button = event.target.closest("[data-restore-history]");
  if (!button) return;
  const record = appState.historyRecords.find((item) => item.id === button.dataset.restoreHistory);
  if (!record) return;
  pushUndo();
  appState.currentInput = record.input;
  appState.selectedLifeStatus = record.selectedLifeStatus;
  appState.generatedPlans = clone(record.generatedPlans);
  appState.judgement = record.judgement;
  appState.resultMode = "ready";
  saveState();
  closeDrawers();
  hydrate();
  showToast("这一步已经恢复");
}

function addHistory(action, plan, tuningTrail = []) {
  appState.historyRecords.unshift({ id: createId("history"), input: appState.currentInput, selectedLifeStatus: appState.selectedLifeStatus, action, tuningTrail: clone(tuningTrail), finalPlanTitle: plan?.title || "", judgement: appState.judgement, generatedPlans: clone(appState.generatedPlans), createdAt: new Date().toISOString() });
  appState.historyRecords = appState.historyRecords.slice(0, 18);
}

function getDraft(planId) {
  appState.noteDrafts[planId] ||= { text: "", images: [], voiceClips: [], moodTags: [], completionStatus: "做了一点点", locationTag: "没写地点", visibility: "private" };
  return appState.noteDrafts[planId];
}

function addImage(planId) {
  appState.activeImagePlanId = planId;
  dom.noteImageInput.value = "";
  dom.noteImageInput.click();
}

function handleImageUpload(event) {
  const planId = appState.activeImagePlanId;
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    pushUndo();
    const draft = planId === "global" ? getGlobalDraft() : getDraft(planId);
    draft.images = [...draft.images, reader.result].slice(0, 4);
    saveState();
    renderResults();
    renderExperienceNotes();
    showToast("照片已经放进今天的小相册");
  };
  reader.readAsDataURL(file);
}

function addVoice(planId) {
  pushUndo();
  const draft = getDraft(planId);
  draft.voiceClips = [...draft.voiceClips, "00:18 今日语音记录"].slice(0, 3);
  saveState();
  renderResults();
  showToast("加了一段模拟语音");
}

function toggleDraftArray(planId, key, value) {
  pushUndo();
  const draft = getDraft(planId);
  draft[key] = draft[key].includes(value) ? draft[key].filter((item) => item !== value) : [...draft[key], value];
  saveState();
  renderResults();
}

function setDraftValue(planId, key, value) {
  pushUndo();
  getDraft(planId)[key] = value;
  saveState();
  renderResults();
}

function saveExperienceNote(planId) {
  const plan = findPlan(planId);
  const draft = getDraft(planId);
  if (!plan) return;
  if (!draft.text.trim() && !draft.images.length && !draft.voiceClips.length) {
    showToast("先留下一个小瞬间吧");
    return;
  }
  pushUndo();
  const visibility = visibilityOptions.find((item) => item.key === draft.visibility) || visibilityOptions[0];
  appState.experienceNotes.unshift({ id: createId("note"), date: new Date().toLocaleDateString("zh-CN"), relatedPlanId: plan.id, relatedPlanTitle: plan.title, text: draft.text.trim(), images: clone(draft.images), voiceClips: clone(draft.voiceClips), moodTags: clone(draft.moodTags), completionStatus: draft.completionStatus, locationTag: draft.locationTag, visibility: draft.visibility, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
  appState.noteDrafts[planId] = { text: "", images: [], voiceClips: [], moodTags: [], completionStatus: "做了一点点", locationTag: "没写地点", visibility: "private" };
  saveState();
  renderResults();
  renderExperienceNotes();
  showToast(visibility.toast);
}

function renderExperienceNotes() {
  const notes = appState.activeNoteFilter === "all" ? appState.experienceNotes : appState.experienceNotes.filter((item) => item.visibility === appState.activeNoteFilter);
  const globalDraft = getGlobalDraft();
  const composer = `
    <section class="note-composer">
      <div>
        <h4>今日体验笔记</h4>
        <p class="note-help">留一句话、一张图，或者一段语音，都算把这一天接住了。</p>
      </div>
      <textarea rows="4" data-global-note-text placeholder="今天有什么小瞬间值得留下？">${escapeHtml(globalDraft.text)}</textarea>
      <div class="composer-actions">
        <button class="mini-button" type="button" data-global-add-image>添加图片</button>
        <button class="mini-button" type="button" data-global-add-voice>添加一段语音</button>
        <button class="primary-button" type="button" data-global-save-note>保存今日笔记</button>
      </div>
      <div class="album-row">${globalDraft.images.map((src) => `<div class="album-image"><img src="${src}" alt="体验照片"></div>`).join("")}</div>
      <div class="voice-row">${globalDraft.voiceClips.map((clip) => `<span class="voice-chip">${escapeHtml(clip)}</span>`).join("")}</div>
      <section class="detail-section"><h4>今天的感觉</h4><div class="pill-row">${noteMoodOptions.map((item) => `<button class="pill ${globalDraft.moodTags.includes(item) ? "is-active" : ""}" type="button" data-global-mood="${escapeAttr(item)}">${item}</button>`).join("")}</div></section>
      <section class="detail-section"><h4>可见范围</h4><div class="visibility-options">${visibilityOptions.map((item) => `<button class="visibility-card ${globalDraft.visibility === item.key ? "is-active" : ""}" type="button" data-global-visibility="${item.key}"><strong>${item.label}</strong><span>${getVisibilityText(item.key)}</span></button>`).join("")}</div></section>
    </section>
  `;
  if (!notes.length) {
    dom.experienceNotesList.innerHTML = `${composer}<div class="empty-state">还没有留下今日体验。做了一点点也算数，先记录一个瞬间就好。</div>`;
    return;
  }
  dom.experienceNotesList.innerHTML = composer + notes.map((item) => {
    const visibility = visibilityOptions.find((option) => option.key === item.visibility) || visibilityOptions[0];
    return `<article class="drawer-item"><div class="meta-line"><span>${escapeHtml(item.date)}</span><span class="tag purple">${visibility.label}</span></div><h3>${escapeHtml(item.relatedPlanTitle)}</h3><p>${escapeHtml(item.text || "今天只留下了一点点记录。")}</p><div class="album-row">${item.images.map((src) => `<div class="album-image"><img src="${src}" alt="体验照片"></div>`).join("")}</div><div class="voice-row">${item.voiceClips.map((clip) => `<span class="voice-chip">${escapeHtml(clip)}</span>`).join("")}</div><div class="mini-tags">${item.moodTags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}<span class="tag blue">${escapeHtml(item.locationTag || "没写地点")}</span><span class="tag green">${escapeHtml(item.completionStatus)}</span></div></article>`;
  }).join("");
}

function getGlobalDraft() {
  appState.noteDrafts.global ||= { text: "", images: [], voiceClips: [], moodTags: [], visibility: "private" };
  return appState.noteDrafts.global;
}

function handleGlobalNoteInput(event) {
  const input = event.target.closest("[data-global-note-text]");
  if (!input) return;
  getGlobalDraft().text = input.value;
  saveState();
}

function handleGlobalNoteClick(event) {
  const addImageButton = event.target.closest("[data-global-add-image]");
  const addVoiceButton = event.target.closest("[data-global-add-voice]");
  const moodButton = event.target.closest("[data-global-mood]");
  const visibilityButton = event.target.closest("[data-global-visibility]");
  const saveButton = event.target.closest("[data-global-save-note]");
  const draft = getGlobalDraft();
  if (addImageButton) {
    appState.activeImagePlanId = "global";
    dom.noteImageInput.value = "";
    dom.noteImageInput.click();
  }
  if (addVoiceButton) {
    pushUndo();
    draft.voiceClips = [...draft.voiceClips, "00:18 今日语音记录"].slice(0, 3);
    saveState();
    renderExperienceNotes();
    showToast("加了一段模拟语音");
  }
  if (moodButton) {
    pushUndo();
    const value = moodButton.dataset.globalMood;
    draft.moodTags = draft.moodTags.includes(value) ? draft.moodTags.filter((item) => item !== value) : [...draft.moodTags, value];
    saveState();
    renderExperienceNotes();
  }
  if (visibilityButton) {
    pushUndo();
    draft.visibility = visibilityButton.dataset.globalVisibility;
    saveState();
    renderExperienceNotes();
  }
  if (saveButton) saveGlobalExperienceNote();
}

function saveGlobalExperienceNote() {
  const draft = getGlobalDraft();
  if (!draft.text.trim() && !draft.images.length && !draft.voiceClips.length) {
    showToast("先留下一个小瞬间吧");
    return;
  }
  pushUndo();
  const visibility = visibilityOptions.find((item) => item.key === draft.visibility) || visibilityOptions[0];
  appState.experienceNotes.unshift({
    id: createId("note"),
    date: new Date().toLocaleDateString("zh-CN"),
    relatedPlanId: appState.selectedPlanId || "",
    relatedPlanTitle: findPlan(appState.selectedPlanId)?.title || "今日体验",
    text: draft.text.trim(),
    images: clone(draft.images),
    voiceClips: clone(draft.voiceClips),
    moodTags: clone(draft.moodTags),
    completionStatus: "做了一点点",
    locationTag: "没写地点",
    visibility: draft.visibility,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  });
  appState.noteDrafts.global = { text: "", images: [], voiceClips: [], moodTags: [], visibility: "private" };
  saveState();
  renderExperienceNotes();
  showToast(visibility.toast);
}

function undo() {
  const previous = appState.undoStack.pop();
  if (!previous) return;
  const stack = appState.undoStack;
  appState = { ...defaultState(), ...previous, undoStack: stack };
  saveState();
  hydrate();
  showToast("已撤回上一步");
}

function showEndPage() {
  pushUndo();
  dom.heroCard.classList.add("is-hidden");
  dom.resultSection.classList.add("is-hidden");
  dom.loadingPanel.classList.add("is-hidden");
  dom.endSection.classList.remove("is-hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function restartFromEnd() {
  pushUndo();
  appState.currentInput = "";
  appState.generatedPlans = [];
  appState.selectedPlanId = "";
  appState.resultMode = "idle";
  dom.input.value = "";
  dom.heroCard.classList.remove("is-hidden");
  dom.resultSection.classList.add("is-hidden");
  dom.endSection.classList.add("is-hidden");
  saveState();
  renderPills();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openDrawer(id) {
  closeDrawers();
  const drawer = document.querySelector(`#${id}`);
  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("drawer-open");
  renderSavedPlans();
  renderHistory();
  renderExperienceNotes();
}

function closeDrawers() {
  document.querySelectorAll(".drawer").forEach((drawer) => {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
  });
  document.body.classList.remove("drawer-open");
}

function findPlan(id) {
  return appState.generatedPlans.find((plan) => plan.id === id);
}

function isPlanSaved(plan) {
  return appState.savedPlans.some((item) => item.title === plan.title);
}

function getLifeStatus() {
  return lifeStatusOptions.find((item) => item.label === appState.selectedLifeStatus) || lifeStatusOptions[0];
}

function getStyleLabel(index, adjustType) {
  const tuned = { softer: "更松弛版", cheaper: "省钱打磨版", photo: "更出片版", solo: "独处友好版", friends: "朋友轻约版", rainy: "雨天也能做", lessWalk: "少走路版", ritual: "仪式感版" }[adjustType];
  if (tuned) return tuned;
  return ["低消耗版", "出片版", "情绪修复版"][index] || "轻量版";
}

function labelForTune(type) {
  return adjustOptions.find((item) => item.key === type)?.label || type || "继续打磨";
}

function getVisibilityText(key) {
  return { private: "只保存在你的今日体验里。", friends: "只分享给你选择的人。", group: "只给选好的小分组看见。", followers: "给关注你的人看见。", public: "所有人都可以看到。", draft: "先放着，不发布。" }[key] || "";
}

function getVisibilityHint(key) {
  return { private: "这条笔记只会保存在你的今日体验里。", friends: "选择你想分享给谁，对方才能看到。", group: "这条笔记只会出现在你选择的分组里。", followers: "分享前可以再检查一下文字和图片。", public: "别放进不想公开的信息。", draft: "这里只保存草稿，不会自动发布。" }[key] || "";
}

function note(id, authorName, publishTime, title, excerpt, imageUrl, tags, relatedCategory, noteType) {
  return { id, platform: "小红书", authorName, publishTime, title, excerpt, imageUrl, sourceUrl: `https://example.com/xhs/${id}`, tags, relatedCategory, relatedMood: "", relatedScenario: "", noteType };
}

function createId(prefix = "id") {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
}

function random(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function formatDate(dateString) {
  return new Date(dateString).toLocaleString("zh-CN", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
}

function tagClass(index) {
  return ["", "blue", "green", "purple"][index % 4];
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  dom.toastStack.appendChild(toast);
  setTimeout(() => toast.remove(), 2600);
}

function escapeHtml(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;");
}

function escapeAttr(value) {
  return escapeHtml(value);
}
