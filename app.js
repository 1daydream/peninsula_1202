const metrics = [
  { label: "当前总分", value: "约 85/130", width: "65%", color: "#CC9F53" },
  { label: "目标总分", value: "125/130", width: "96%", color: "#003B4D" },
  { label: "先抓范围", value: "题型 100 分", width: "77%", color: "#53284F" },
  { label: "预计题型提分", value: "+26 至 +32", width: "80%", color: "#7F2629" }
];

const globalDiagnosis = [
  {
    title: "第一层：答案意识有，证据链不足",
    text: "阅读题有划线和定位痕迹，基础理解可以支撑训练。当前问题在于很多题没有稳定做到“题干关键词 -> 原文证据 -> 选项排除”。"
  },
  {
    title: "第二层：词性框架弱",
    text: "词汇填空和语法填空暴露出词性、派生、动词形式不稳。中文意思可以识别，但空格所需词性没有先判断清楚。"
  },
  {
    title: "第三层：修饰关系读不清",
    text: "七选五、长难句和完形都受影响。从句、非谓语、介词短语没有被识别成“修饰名词/动词”的结构，导致句间逻辑和语境推进断裂。"
  },
  {
    title: "第四层：错题订正停在答案层",
    text: "卷面有批改和划线，但缺少题型动作复盘。后续必须把每道错题归入固定标签：定位、推断、词性、动词、修饰、逻辑、搭配。"
  }
];

const typeDiagnostics = [
  {
    type: "阅读理解 1-15",
    score: "估 22.5/37.5",
    gain: "+7.5 至 +10",
    current: "失分集中在第2、5、7、9、10、13、14题：综合收益、人物评价、标题、例证目的、作者态度、引语意图不稳。",
    root: "定位后缺少二次判断，把“原文出现过”误当成“答案正确”；没有识别名词范围、动词目的和修饰信息的限制。",
    framework: "名词确定题目问的对象和范围；动词确定行为、目的和态度；修饰语负责排除过宽、过窄和偷换选项。",
    action: "每篇阅读写 3 个证据：题干名词/动词、原文证据句、排除项错因。"
  },
  {
    type: "七选五 16-20",
    score: "估 7.5/12.5",
    gain: "+5",
    current: "失分集中在第17、18题：递进补充和转折切换识别不足。",
    root: "只看空前空后表层意思，没有标出代词指代、连接词方向和被修饰对象。",
    framework: "名词处理 this/it/they 等指代；动词和连接词判断前后句动作关系；修饰语判断补充、转折或总结。",
    action: "每个空写四字标签：代词指代、转折对比、递进补充、总分关系。"
  },
  {
    type: "整本书阅读/语篇填词 21-30",
    score: "估 5/10",
    gain: "+3 至 +4",
    current: "失分集中在第21、22、24、27、28、30题：动作词、事实词块、描述词、舞台表达和主题词承接不稳。",
    root: "固定搭配和上下文复现意识不足，空格词没有先归入名词、动词或修饰语。",
    framework: "名词锁定人物、物品和抽象主题；动词锁定事件推进；修饰语补充场景和评价。",
    action: "整理高频词块：play the part of, tell the truth, break a leg, be caught in 等。"
  },
  {
    type: "完形填空 31-45",
    score: "估 7/15",
    gain: "+5 至 +6",
    current: "失分集中在第32、33、34、37、38、39、40、41、43、44、45题：感官线索、动作力度、情绪词、主题名词和固定搭配不稳。",
    root: "逐空翻译，缺少段落情节线；选项之间的词义边界、搭配对象和情绪方向没有先区分。",
    framework: "名词看角色，动词看动作，形容词/副词看情绪和态度。",
    action: "每篇先画三条线：人物线、动作线、情绪线；错题记录选项差异。"
  },
  {
    type: "词汇填空 46-50",
    score: "估 3/5",
    gain: "+1.5 至 +2",
    current: "失分集中在第47、49题：altogether 拼写错误，access 词性和拼写不稳。",
    root: "词汇记忆停留在中文意思，没有绑定词性、派生、搭配和句中位置。",
    framework: "先判断空格要名词、动词、形容词还是副词，再写完整拼写。",
    action: "建立错词四列表：原词、词性、派生、例句；每天听写 20 个。"
  },
  {
    type: "语法填空 51-60",
    score: "估 4.5/15",
    gain: "+8 至 +10.5",
    current: "失分集中在第52-59题：不定式、程度副词、形式主语、最高级、被动、定语从句、动名词主语、被动语态连续失分。",
    root: "没有先判断句子主干，导致不知道括号词该变成什么形式。",
    framework: "句子只先问两件事：名词是谁，动词是什么；剩下都是修饰或连接。",
    action: "按考点专项训练：动词形式 4 天，名词限定 2 天，从句修饰 2 天，混合篇章 4 天。"
  }
];

const solutions = [
  {
    title: "阅读理解",
    cycle: "每天 2 篇，25 分钟",
    steps: ["题干圈名词和动词", "原文只划证据句", "每个错选项写一个错因", "主旨题最后做"],
    target: "从约 22.5/37.5 提到 30-32.5"
  },
  {
    title: "七选五",
    cycle: "每天 1 篇，12 分钟",
    steps: ["先看段首段尾", "标代词 this/it/they", "标 however/additionally/finally", "空后验证"],
    target: "从约 7.5/12.5 提到 12.5"
  },
  {
    title: "整本书阅读/语篇填词",
    cycle: "隔天 1 组，10 分钟",
    steps: ["先读故事线", "找空格词性", "回看复现词", "整理固定搭配"],
    target: "从约 5/10 提到 8-9"
  },
  {
    title: "完形填空",
    cycle: "每天 1 篇，18 分钟",
    steps: ["不看选项先读首尾段", "给每段写情绪词", "比较四个选项词义边界", "错题按搭配/情绪/逻辑分类"],
    target: "从约 7/15 提到 12-13"
  },
  {
    title: "词汇填空",
    cycle: "每天 20 词，8 分钟",
    steps: ["中文不等于答案", "先判词性", "再写派生", "最后检查拼写"],
    target: "从约 3/5 提到 4.5-5"
  },
  {
    title: "语法填空",
    cycle: "每天 1 篇 + 1 个专项",
    steps: ["先划主谓宾", "括号动词看谓语/非谓语", "名词前看冠词和限定", "从句看缺不缺成分"],
    target: "从约 4.5/15 提到 12.5-15"
  }
];

const grammarGroups = [
  {
    title: "一、名词系统：句子的对象",
    items: [
      ["名词单复数", "可数/不可数、规则复数、不规则复数", "决定谓语单复数，也影响冠词和代词"],
      ["冠词", "a/an/the/零冠词", "限定一个名词是泛指还是特指"],
      ["代词", "人称、物主、反身、指示、不定代词", "代替名词，阅读中常做指代题"],
      ["所有格", "Tom's, students' effort, of 结构", "说明名词之间的所属关系"]
    ]
  },
  {
    title: "二、动词系统：句子的动作",
    items: [
      ["时态", "一般/进行/完成/完成进行", "说明动作发生时间和状态"],
      ["语态", "主动/被动", "判断名词是动作发出者还是承受者"],
      ["情态动词", "can, must, should, may 等", "表达能力、义务、推测、建议"],
      ["非谓语", "to do, doing, done", "不是主句核心动词，通常修饰名词或动词"],
      ["主谓一致", "谓语动词跟主语名词一致", "语法填空和改错高频点"]
    ]
  },
  {
    title: "三、修饰系统：修饰名词或动词",
    items: [
      ["形容词", "修饰名词", "a practical skill"],
      ["副词", "修饰动词、形容词、句子", "speak clearly / extremely hard"],
      ["介词短语", "in the classroom, with expert help", "修饰名词或动词，补充地点、方式、对象"],
      ["比较级最高级", "more, most, -er, -est", "比较名词或动作的程度"]
    ]
  },
  {
    title: "四、从句系统：整句话充当一个词性",
    items: [
      ["定语从句", "修饰名词，像形容词", "the turtles which lay their eggs"],
      ["名词性从句", "整句当名词用", "what we can gain"],
      ["状语从句", "修饰动词或整句", "when things go wrong"],
      ["同位语从句", "解释前面的抽象名词", "the fact that..."]
    ]
  },
  {
    title: "五、句子结构：把语法还原到骨架",
    items: [
      ["简单句", "一个主干", "主语 + 谓语 + 宾语/表语"],
      ["并列句", "两个主干并列", "and, but, or, so"],
      ["复合句", "主句 + 从句", "先找主句，再看从句修饰谁"],
      ["特殊句式", "强调、倒装、省略、there be", "识别后还原正常语序"]
    ]
  }
];

const questionRows = [
  ["1", "阅读A-细节时间", 2.5, 2.5, 0, "定位到 8 am to 4 pm，细节题可得分。", "保留：题干关键词直接回文定位。"],
  ["2", "阅读A-综合收益", 2.5, 0, 2.5, "把局部信息当成完整收益，未整合 practical skills + growth。", "选项必须覆盖原文多个收益点。"],
  ["3", "阅读A-加入条件", 2.5, 2.5, 0, "能定位 UK driving licence。", "保留：required 题只找硬条件。"],
  ["4", "阅读B-细节原因", 2.5, 2.5, 0, "能从 auntie was a nurse 定位动机。", "保留：人物经历题找因果动词 inspire。"],
  ["5", "阅读B-人物评价", 2.5, 0, 2.5, "人物品质题选项边界不清。", "用证据归纳：patiently + share knowledge -> devoted/selfless。"],
  ["6", "阅读B-观点细节", 2.5, 2.5, 0, "能定位 improved work and patient care。", "保留：观点题抓引号。"],
  ["7", "阅读B-标题", 2.5, 0, 2.5, "标题题容易选过窄或偏主题。", "标题=人物+核心事件+意义，不能只抓局部。"],
  ["8", "阅读C-细节特征", 2.5, 2.5, 0, "能定位 shortened words and slang。", "保留：features 题直接找定义句。"],
  ["9", "阅读C-例证目的", 2.5, 0, 2.5, "hashtag 例子作用判断错误。", "例子永远服务前一句观点，不服务例子本身。"],
  ["10", "阅读C-作者态度", 2.5, 0, 2.5, "态度题没有区分 balanced/objective 与 favorable。", "看正反两面和转折词 while/however。"],
  ["11", "阅读C-建议", 2.5, 2.5, 0, "能定位 responsibly。", "保留：should 题找建议句。"],
  ["12", "阅读D-获奖原因", 2.5, 2.5, 0, "能定位 high technology restore forests。", "保留：why 题找获奖后解释句。"],
  ["13", "阅读D-引语意图", 2.5, 0, 2.5, "引语题未抓 end goal 和 method 的关系。", "引语要先翻译主干，再判断说话目的。"],
  ["14", "阅读D-例证目的", 2.5, 0, 2.5, "Microsoft/Nestle 例子作用误判。", "公司例子说明 financial model / support，不是泛泛重要性。"],
  ["15", "阅读D-词义猜测", 2.5, 2.5, 0, "scale up 能由上下文判断 increase。", "保留：短语猜测看前后数量变化。"],
  ["16", "七选五", 2.5, 2.5, 0, "开头衔接能判断。", "保留：首段空优先看上文问题句。"],
  ["17", "七选五", 2.5, 0, 2.5, "递进补充关系漏判。", "标 additionally/also 这类补充信号。"],
  ["18", "七选五", 2.5, 0, 2.5, "段落转入缺点，转折关系不稳。", "空前有优点，空后谈问题，优先找转折句。"],
  ["19", "七选五", 2.5, 2.5, 0, "能接住 memory 质量话题。", "保留：抽象名词重复是强线索。"],
  ["20", "七选五", 2.5, 2.5, 0, "能判断 working memory capacity。", "保留：this/it 指代前一句信息。"],
  ["21", "语篇填词", 1, 0, 1, "hid/lied 等故事动作混淆。", "先读人物关系，再定动作。"],
  ["22", "语篇填词", 1, 0, 1, "事实/秘密词块不稳。", "整理 tell the truth / hide the fact。"],
  ["23", "语篇填词", 1, 1, 0, "能判断 for themselves。", "保留：介词搭配和反身代词。"],
  ["24", "语篇填词", 1, 0, 1, "green room 描述词判断不稳。", "空格修饰 walls，先定形容词。"],
  ["25", "语篇填词", 1, 1, 0, "can 后接动词原形能处理。", "保留：情态动词后动词原形。"],
  ["26", "语篇填词", 1, 1, 0, "people with your lives 语境可接上。", "保留：介词短语修饰 people。"],
  ["27", "语篇填词", 1, 0, 1, "stage/on stage 搭配误判。", "固定搭配单独背。"],
  ["28", "语篇填词", 1, 0, 1, "break a leg 戏剧祝福语不熟。", "文化词块归入固定表达。"],
  ["29", "语篇填词", 1, 1, 0, "heard the audience grow quiet 可理解。", "保留：感官动词 + 宾语 + 补足语。"],
  ["30", "语篇填词", 1, 0, 1, "抽象名词 love 的语境承接不稳。", "回看台词和主题词。"],
  ["31", "完形", 1, 1, 0, "Peanut 对口令 sit 反应清楚。", "保留：动作题看后文动作。"],
  ["32", "完形", 1, 0, 1, "deaf 对 hear 的线索没有抓稳。", "选项必须匹配前文 deaf/blind。"],
  ["33", "完形", 1, 0, 1, "tapped lightly 搭配不稳。", "动作副词看力度和场景。"],
  ["34", "完形", 1, 0, 1, "voice/word/signal/gesture 边界不清。", "结合 familiar 和 deaf，判断非声音信号。"],
  ["35", "完形", 1, 1, 0, "treat/cookie 语义能匹配。", "保留：同义复现。"],
  ["36", "完形", 1, 1, 0, "children cheered 情绪线明确。", "保留：感叹号和成功语境。"],
  ["37", "完形", 1, 0, 1, "lined up to meet 搭配误判。", "动作线：one by one 对应 lined up。"],
  ["38", "完形", 1, 0, 1, "same haircut/colour 等细节选错。", "同类比较要回看 boy 的外貌描述。"],
  ["39", "完形", 1, 0, 1, "tiny/anxious/quiet 多形容词情绪混淆。", "形容词修饰 Peanut 的初见状态。"],
  ["40", "完形", 1, 0, 1, "actually/briefly 等副词功能不清。", "副词修饰 felt，判断真实感受。"],
  ["41", "完形", 1, 0, 1, "motherhood/relationship 主题词误判。", "protectiveness 对应 motherhood。"],
  ["42", "完形", 1, 1, 0, "undoubtedly 承接 miracle 基本可判断。", "保留：句间评价副词。"],
  ["43", "完形", 1, 0, 1, "moved/appreciated 结果动词不稳。", "have + done + lives，选影响生命的动词。"],
  ["44", "完形", 1, 0, 1, "reminder/notice/choice 边界不清。", "a reminder to the world 是固定语义。"],
  ["45", "完形", 1, 0, 1, "consideration/kindness 搭配不熟。", "并列词看语义同类：consideration and kindness。"],
  ["46", "词汇填空", 1, 1, 0, "disturb 拼写正确。", "保留：中文义 + 句中动词。"],
  ["47", "词汇填空", 1, 0, 1, "altogether 拼写错误。", "长副词分音节记忆：al-to-ge-ther。"],
  ["48", "词汇填空", 1, 1, 0, "legal 正确。", "保留：形容词修饰 age。"],
  ["49", "词汇填空", 1, 0, 1, "access 拼写和词性错误。", "without access to 是名词短语。"],
  ["50", "词汇填空", 1, 1, 0, "emotional 基本正确。", "保留：形容词修饰 meaning。"],
  ["51", "语法填空", 1.5, 1.5, 0, "preparing for 可判断。", "保留：spend time doing。"],
  ["52", "语法填空", 1.5, 0, 1.5, "to afford 不定式目的/方式未稳。", "way to do 固定结构。"],
  ["53", "语法填空", 1.5, 0, 1.5, "heavily 副词修饰 invest。", "先找被修饰动词 invest。"],
  ["54", "语法填空", 1.5, 0, 1.5, "It is challenging to do 结构不稳。", "形式主语 it + be + adj + to do。"],
  ["55", "语法填空", 1.5, 0, 1.5, "one of the most famous 最高级结构不稳。", "one of + the + 最高级 + 复数名词。"],
  ["56", "语法填空", 1.5, 0, 1.5, "have been made / were made 语态时态判断不稳。", "rules 与 make 是被动关系。"],
  ["57", "语法填空", 1.5, 0, 1.5, "which/that 引导定语从句不稳。", "先判断从句修饰 rules，且从句缺主语。"],
  ["58", "语法填空", 1.5, 0, 1.5, "doing well 作主语，动名词不稳。", "动词短语作名词用，用 doing。"],
  ["59", "语法填空", 1.5, 0, 1.5, "are viewed 被动语态不稳。", "sports 与 view 是被动关系。"],
  ["60", "语法填空", 1.5, 1.5, 0, "more similar 比较级可判断。", "保留：than 前找比较级。"]
];

const viewTitles = {
  overview: "授课计划",
  typeDiagnosis: "分题型诊断",
  solutions: "题型方案",
  grammar: "附 1 语法点全",
  questionGuide: "附 2 题型全解"
};

let activeFilter = "全部";

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function renderMetrics() {
  const grid = document.querySelector("#metricsGrid");
  grid.innerHTML = "";
  metrics.forEach((item) => {
    const card = el("div", "metric");
    card.append(el("span", "", item.label), el("strong", "", item.value));
    const bar = el("i");
    bar.style.setProperty("--w", item.width);
    bar.style.setProperty("--c", item.color);
    card.append(bar);
    grid.append(card);
  });
}

function renderGlobalDiagnosis() {
  const list = document.querySelector("#globalDiagnosis");
  list.innerHTML = "";
  globalDiagnosis.forEach((item) => {
    const row = el("article", "stack-item");
    row.append(el("strong", "", item.title), el("p", "", item.text));
    list.append(row);
  });
}

function renderTypeCards() {
  const grid = document.querySelector("#typeCards");
  grid.innerHTML = "";
  typeDiagnostics.forEach((item) => {
    const card = el("article", "diagnosis-card");
    card.innerHTML = `
      <div class="card-top">
        <h3>${item.type}</h3>
        <span>${item.score}</span>
      </div>
      <div class="gain">预计提分 ${item.gain}</div>
      <dl>
        <dt>失分细则</dt><dd>${item.current}</dd>
        <dt>原因识别</dt><dd>${item.root}</dd>
        <dt>框架解决</dt><dd>${item.framework}</dd>
        <dt>训练动作</dt><dd>${item.action}</dd>
      </dl>
    `;
    grid.append(card);
  });
}

function renderOverviewPlanCards() {
  const grid = document.querySelector("#overviewPlanCards");
  grid.innerHTML = "";
  typeDiagnostics.forEach((item, index) => {
    const card = el("article", "teaching-card");
    card.innerHTML = `
      <div class="lesson-index">${String(index + 1).padStart(2, "0")}</div>
      <h3>${item.type}</h3>
      <p><strong>失分：</strong>${item.current}</p>
      <p><strong>识别：</strong>${item.root}</p>
      <p><strong>用框架解决：</strong>${item.framework}</p>
      <div class="target">${item.score}｜预计提分 ${item.gain}</div>
    `;
    grid.append(card);
  });
}

function renderSolutions() {
  const grid = document.querySelector("#solutionCards");
  grid.innerHTML = "";
  solutions.forEach((item) => {
    const card = el("article", "plan-card");
    const steps = item.steps.map((step) => `<li>${step}</li>`).join("");
    card.innerHTML = `
      <div class="card-top">
        <h3>${item.title}</h3>
        <span>${item.cycle}</span>
      </div>
      <ul>${steps}</ul>
      <div class="target">${item.target}</div>
    `;
    grid.append(card);
  });
}

function renderGrammar() {
  const board = document.querySelector("#grammarBoard");
  board.innerHTML = "";
  grammarGroups.forEach((group) => {
    const section = el("section", "grammar-section");
    const rows = group.items.map((item) => `
      <tr>
        <td>${item[0]}</td>
        <td>${item[1]}</td>
        <td>${item[2]}</td>
      </tr>
    `).join("");
    section.innerHTML = `
      <h3>${group.title}</h3>
      <div class="table-wrap compact">
        <table>
          <thead>
            <tr><th>语法点</th><th>内容</th><th>极简解释</th></tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
    board.append(section);
  });
}

function renderFilters() {
  const tools = document.querySelector("#tableFilters");
  const filters = ["全部", ...new Set(questionRows.map((row) => row[1].split("-")[0]))];
  tools.innerHTML = "";
  filters.forEach((filter) => {
    const button = el("button", filter === activeFilter ? "filter is-active" : "filter", filter);
    button.addEventListener("click", () => {
      activeFilter = filter;
      renderFilters();
      renderQuestionRows();
    });
    tools.append(button);
  });
}

function renderQuestionRows() {
  const tbody = document.querySelector("#questionRows");
  tbody.innerHTML = "";
  const rows = questionRows.filter((row) => activeFilter === "全部" || row[1].startsWith(activeFilter));
  rows.forEach((row) => {
    const tr = el("tr");
    const gainClass = Number(row[4]) > 0 ? "score-loss" : "score-ok";
    tr.innerHTML = `
      <td>${row[0]}</td>
      <td>${row[1]}</td>
      <td>${row[2]}</td>
      <td>${row[3]}</td>
      <td><span class="${gainClass}">+${row[4]}</span></td>
      <td>${row[5]}</td>
      <td>${row[6]}</td>
    `;
    tbody.append(tr);
  });
}

function setupNav() {
  document.querySelectorAll(".nav-item").forEach((button) => {
    button.addEventListener("click", () => {
      const view = button.dataset.view;
      document.querySelectorAll(".nav-item").forEach((item) => item.classList.remove("is-active"));
      document.querySelectorAll(".view").forEach((item) => item.classList.remove("is-visible"));
      button.classList.add("is-active");
      document.querySelector(`#${view}`).classList.add("is-visible");
      document.querySelector("#viewTitle").textContent = viewTitles[view];
    });
  });
}

function renderAll() {
  renderMetrics();
  renderGlobalDiagnosis();
  renderOverviewPlanCards();
  renderTypeCards();
  renderSolutions();
  renderGrammar();
  renderFilters();
  renderQuestionRows();
}

setupNav();
renderAll();
