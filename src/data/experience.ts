// 「經歷」頁的資料。postId 是站上對應心得文章的 slug（找不到就不顯示連結）。
// 年份只標有把握的，不確定的留空。

export interface Achievement {
  title: string;
  detail: string;
  year?: string;
  postId?: string;
  en?: { title: string; detail: string };
}

export interface Talk {
  /** YYYY-MM-DD 或 YYYY-MM（只知道月份時）。晚於建置日的自動進「即將登場」 */
  date: string;
  event: string;
  topic?: string;
  detail?: string;
  postId?: string;
  /** 大型場次，名稱以強調色顯示 */
  major?: boolean;
  /** 剖面圖的短標籤；完整名稱仍保留在清單與提示中 */
  chartLabel?: string;
  /** 同一系列的實際場次數（預設 1），總場數會加總 */
  count?: number;
  /** 現場側拍（只給大場配，避免頁面變相簿） */
  photo?: string;
  /** 英文版的活動名稱與講題 */
  en?: { event: string; topic?: string; detail?: string };
}

export interface Media {
  outlet: string;
  detail: string;
  year?: string;
  postId?: string;
  /** 報導畫面／新聞截圖 */
  photo?: string;
  en?: { outlet: string; detail: string };
}

export const achievements: Achievement[] = [
  {
    title: 'Anthropic 全球 Hackathon 入選（錄取率約 2.4%）',
    detail: '兩萬多人取五百的全球賽，六天 solo 打造 Cairn——AI 時代的社群知識地圖，以 Claude Managed Agents 實作 custodian agent「Moss」。',
    year: '2026',
    postId: 'antropic-hackathon',
    en: { title: 'Selected for Anthropic’s global hackathon', detail: '500 builders chosen from more than 20,000 applicants. I built Cairn solo in six days, with Moss, a custodian agent running on Claude Managed Agents.' },
  },
  {
    title: 'NVIDIA × LangChain Generative AI Agents Developer Contest — Top 100',
    detail: '以 LLMAvatarTalk（ASR × LLM × TTS × Audio2Face × Metahuman 的互動虛擬助理）入選前百強。',
    year: '2024',
    en: { title: 'Top 100, NVIDIA × LangChain Generative AI Agents Developer Contest', detail: 'With LLMAvatarTalk, an interactive assistant combining ASR, an LLM, TTS, Audio2Face and MetaHuman.' },
  },
  {
    title: 'AppWorks Accelerator #31',
    detail: '以 AILogora 入選 AppWorks 加速器，與百餘位創業者一同衝刺。',
    en: { title: 'AppWorks Accelerator #31', detail: 'Selected with AILogora, alongside more than a hundred founders.' },
  },
  {
    title: 'AI 新銳領航者競賽（長榮航空組）第一名',
    detail: 'SAS 競賽長榮航空組冠軍。',
    year: '2019',
    en: { title: '1st place, AI Rising Star Competition (EVA Air track)', detail: 'A data science competition hosted by SAS.' },
  },
];

// 演講、工作坊與企業內訓（日期只知道月份的先標到月）
export const talks: Talk[] = [
  { date: '2026-01', event: 'GenAI 小聚', topic: '三刀流工程師', en: { event: 'GenAI Meetup', topic: 'The Three-Sword Engineer' } },
  { date: '2026-01', event: 'Twinkle AI × GDG 一週年活動', detail: '介紹 AILogora，70 餘人線下聚會。', en: { event: 'Twinkle AI × GDG anniversary', detail: 'Introduced AILogora to 70+ people.' } },
  {
    date: '2026-01',
    event: 'R-Ladies Taipei × 台北大學統計系',
    topic: '從 Side Project 到 Business：AILogora 開發實錄與 Vibe Coding 實踐',
    postId: 'r-ladies',
    en: { event: 'R-Ladies Taipei × NTPU Statistics', topic: 'From Side Project to Business: Building AILogora with Vibe Coding' },
  },
  { date: '2026-02', event: '某科技公司內部分享', topic: '萬能龍蝦助理', en: { event: 'Internal talk at a tech company', topic: 'The Do-Everything OpenClaw Assistant' } },
  { date: '2026-02-11', event: 'GenAI 小聚', topic: '富養龍蝦大全', en: { event: 'GenAI Meetup', topic: 'Raising Your OpenClaw Agent Well' } },
  { date: '2026-02', event: '某運動科技公司內部分享', topic: '萬能龍蝦助理', en: { event: 'Internal talk at a sports-tech company', topic: 'The Do-Everything OpenClaw Assistant' } },
  { date: '2026-02', event: 'BRP OpenClaw Workshop', en: { event: 'BRP OpenClaw Workshop' } },
  { date: '2026-03', event: 'Taiwan OpenClaw Meetup（MixerBox）', en: { event: 'Taiwan OpenClaw Meetup (MixerBox)' } },
  { date: '2026-03', event: 'AppWorks AI Circle', en: { event: 'AppWorks AI Circle' } },
  { date: '2026-03', event: 'NACC 專題分享', en: { event: 'NACC talk' } },
  { date: '2026-03', event: 'GDG 讀書會', en: { event: 'GDG study group' } },
  { date: '2026-04', event: '中山醫學大學 校園演講', detail: '同月受邀兩場。', count: 2, en: { event: 'Chung Shan Medical University', detail: 'Two campus talks in one month.' } },
  { date: '2026-04', event: '百商 企業內訓', detail: '系列內訓共兩場。', count: 2, en: { event: 'Corporate training series', detail: 'A two-part in-house training.' } },
  {
    date: '2026-04',
    event: '政大 GDG On Campus 讀書會',
    topic: '在 AI 快速變化的時代，找回思考的自主權',
    detail: '帶領一學期讀書會，4–5 月共三場，從 AI FOMO 聊到資訊焦慮與判斷力。',
    count: 3,
    en: { event: 'GDG on Campus NCCU', topic: 'Keeping Your Own Judgment When AI Moves This Fast', detail: 'A semester-long study group, three sessions from April to May, on AI FOMO, information anxiety and judgment.' },
  },
  { date: '2026-04', event: 'Taiwan OpenClaw Meetup 商業場（MixerBox）', en: { event: 'Taiwan OpenClaw Meetup, business edition (MixerBox)' } },
  { date: '2026-05-18', event: 'AIA × Claude Code', en: { event: 'AIA × Claude Code' } },
  {
    date: '2026-05-24',
    event: 'WiDS Taiwan（Women in Data Science）',
    topic: '我的團隊裡有五個 AI：打造你的 Agent 團隊',
    detail: '線上 + 線下約 200 人論壇講者，分享五個月實測 Agent 團隊的效能邊界。',
    postId: 'wids講者心得',
    major: true,
    en: { event: 'WiDS Taiwan (Women in Data Science)', topic: 'Five AIs on My Team: Building Your Agent Team', detail: 'Speaker at a 200-person hybrid forum, on five months of testing what an agent team can and cannot do.' },
  },
  {
    date: '2026-06-04',
    event: 'COMPUTEX / InnoVEX 2026：Open Source Team Taiwan 開源臺灣館',
    chartLabel: 'COMPUTEX / InnoVEX',
    detail: '與 Twinkle AI 夥伴共同參展並分享 Cairn；開源臺灣館由 IMA 籌辦、數位產業署支持。',
    major: true,
    en: { event: 'COMPUTEX / InnoVEX 2026: Open Source Team Taiwan Pavilion', detail: 'Presented Cairn with the Twinkle AI community at the pavilion organized by the Information Management Association (IMA), with support from the Administration for Digital Industries.' },
  },
  {
    date: '2026-07-16',
    event: 'AWS Summit Taipei 2026',
    topic: '從 AI Session 到 Shared Memory：打造 AI Native 的知識基礎建設',
    detail: '現場爆滿的 Agent Memory 分享。',
    major: true,
    photo: '/assets/img/experience/aws-summit.jpg',
    postId: 'aws-跟-agile-演講',
    en: { event: 'AWS Summit Taipei 2026', topic: 'From AI Sessions to Shared Memory: Knowledge Infrastructure for AI-Native Teams', detail: 'A packed session on agent memory.' },
  },
  {
    date: '2026-07-16',
    event: 'Agile Taiwan',
    topic: '從龍蝦到 Cairn，當 Agent 成為團隊成員，記憶要怎麼共享？',
    major: true,
    photo: '/assets/img/experience/agile-taiwan.jpg',
    postId: 'aws-跟-agile-演講',
    en: { event: 'Agile Taiwan', topic: 'From OpenClaw to Cairn: When Agents Join the Team, How Should Memory Be Shared?' },
  },
  { date: '2026-08-04', event: 'AIA 小聚', en: { event: 'AIA Meetup' } },
  {
    date: '2026-08-18',
    event: '2026 台灣人工智慧年會',
    topic: '從 AI Session 到團隊記憶：Cairn 的設計與實作',
    major: true,
    photo: '/assets/img/speaking/aia-conference-2026.webp',
    en: { event: 'Taiwan AI Annual Conference 2026', topic: 'From AI Sessions to Team Memory: Designing and Building Cairn' },
  },
  {
    date: '2026-10-08',
    event: 'AI Tinkerers Taipei — Kickoff: Technical Show-and-Tell',
    topic: 'Cairn: Building Reliable Memory for Humans and AI',
    detail: '在 AI Tinkerers 台北首場聚會分享 Cairn，以及人與 AI Agent 的可靠記憶設計。',
    en: { event: 'AI Tinkerers Taipei — Kickoff: Technical Show-and-Tell', topic: 'Cairn: Building Reliable Memory for Humans and AI', detail: 'Presented Cairn at the Taipei chapter’s inaugural technical show-and-tell, sharing how people and AI agents can build reliable memory.' },
  },
  { date: '2026-10-18', event: '桂格 企業內訓', en: { event: 'Corporate training' } },
  {
    date: '2026-11-01',
    event: '數據早餐桌 × 好事加碼場（數聚村莊）',
    topic: '為什麼我的 AI 每次都像第一天上班？',
    detail: '聊聊如何讓 AI 從一次性工具，成為理解組織脈絡的協作者。',
    en: { event: 'Data Breakfast × Social Good Special (Data Village)', topic: 'Why Does My AI Act Like It’s Always Its First Day at Work?', detail: 'How AI can move from a one-off tool to a collaborator that understands an organization’s context.' },
  },
  {
    date: '2026-11-05',
    event: 'AppWorks 分享',
    detail: '分享 Agent Memory，著重架構設計。',
    en: { event: 'AppWorks talk', detail: 'A talk on agent memory, with a focus on architecture.' },
  },
  {
    date: '2026-11-11',
    event: 'Generative AI 年會小聚 2026',
    en: { event: 'Generative AI Conference Meetup 2026' },
  },
  {
    date: '2026-11-15',
    event: '台灣 AEC（建築 × 工程 × 營造）產業技能開源知識庫小聚 #4',
    topic: 'AI Agent 的記憶與知識應用',
    detail: '台中實體場，線上同步進行。',
    en: { event: 'Taiwan AEC Open-Source Skills Knowledge Base Meetup #4', topic: 'AI Agent Memory and Knowledge Applications', detail: 'An in-person meetup in Taichung, with simultaneous online participation.' },
  },
  {
    date: '2026-11-27',
    event: '新創公司內部分享',
    topic: 'Company Brain',
    en: { event: 'Internal talk at a startup', topic: 'Company Brain' },
  },
  { date: '2026-12-18', event: '新創企業發展協會 演講', en: { event: 'Talk for a startup development association' } },
];

/** 歷年紀錄依台北日期分成已完成和預定。年度圖表在新年度第一場完成後才換年。 */
export function talkStats(
  today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Taipei' }).format(new Date()),
  entries: Talk[] = talks,
) {
  const past = entries.filter((t) => t.date <= today).sort((a, b) => b.date.localeCompare(a.date));
  const upcoming = entries.filter((t) => t.date > today).sort((a, b) => a.date.localeCompare(b.date));
  const count = (items: Talk[]) => items.reduce((n, t) => n + (t.count ?? 1), 0);
  const year = past[0]?.date.slice(0, 4);
  const annual = year ? {
    year: Number(year),
    today,
    talks: entries.filter((t) => t.date.startsWith(`${year}-`)),
  } : null;
  return { past, pastTotal: count(past), upcoming, scheduled: count(upcoming), annual };
}

export const media: Media[] = [
  {
    outlet: '《商業周刊》',
    detail: '受訪談 OpenClaw 與 AI Agent 的實際應用、上手門檻與觀察。',
    year: '2026',
    postId: '商周',
    en: { outlet: 'Business Weekly', detail: 'Interviewed on OpenClaw and AI agents in practice: what they are good for, how hard they are to start with, and what I have seen.' },
  },
  {
    outlet: '非凡新聞',
    detail: '專訪示範 AI Agent 的行政應用（簡報、會議記錄、Agent 圓桌會議），並談使用風險與 NemoClaw 的影響。',
    year: '2026',
    postId: '非凡新聞',
    en: { outlet: 'USTV News', detail: 'A feature interview demonstrating AI agents for admin work (slides, meeting notes, an agent round table), plus the risks and what NemoClaw changes.' },
  },
  {
    outlet: '公視',
    detail: '新聞採訪 +《尖峰對談》節目，以龍蝦（OpenClaw）使用者身分分享 AI Agent 的日常。',
    year: '2026',
    postId: '公視媒體經驗',
    en: { outlet: 'PTS (Taiwan Public Television)', detail: 'A news interview and a PTS talk-show appearance, sharing daily life with AI agents as an OpenClaw user.' },
  },
];
