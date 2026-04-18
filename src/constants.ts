export interface WordChallenge {
  character: string;
  correct: string;
  incorrect: string;
  hint: string;
  level: 'easy' | 'medium' | 'hard';
}

export const WORD_LIST: WordChallenge[] = [
  // ===== 初级 (easy) =====
  { character: "拨", correct: "bō", incorrect: "bá", hint: "拨动", level: "easy" },
  { character: "锄", correct: "chú", incorrect: "cú", hint: "锄头", level: "easy" },
  { character: "俏", correct: "qiào", incorrect: "qiāo", hint: "俏丽", level: "easy" },
  { character: "晤", correct: "wù", incorrect: "wū", hint: "会晤", level: "easy" },
  { character: "弗", correct: "fú", incorrect: "fó", hint: "弗如", level: "easy" },
  { character: "氛", correct: "fēn", incorrect: "fèn", hint: "气氛", level: "easy" },
  { character: "畸", correct: "jī", incorrect: "qí", hint: "畸形", level: "easy" },
  { character: "粟", correct: "sù", incorrect: "lì", hint: "粟米", level: "easy" },
  { character: "隧", correct: "suì", incorrect: "suí", hint: "隧道", level: "easy" },
  { character: "膝", correct: "xī", incorrect: "qī", hint: "膝盖", level: "easy" },
  { character: "酗", correct: "xù", incorrect: "xiōng", hint: "酗酒", level: "easy" },
  { character: "恪", correct: "kè", incorrect: "gè", hint: "恪守", level: "easy" },
  { character: "诲", correct: "huì", incorrect: "huǐ", hint: "教诲", level: "easy" },
  { character: "溃", correct: "kuì", incorrect: "guì", hint: "溃败", level: "easy" },
  { character: "框", correct: "kuàng", incorrect: "kuāng", hint: "框架", level: "easy" },
  { character: "纤", correct: "xiān", incorrect: "qiān", hint: "纤维", level: "easy" },
  { character: "档", correct: "dàng", incorrect: "dǎng", hint: "档案", level: "easy" },

  // ===== 中级 (medium) =====
  { character: "颌", correct: "hé", incorrect: "gé", hint: "下颌", level: "medium" },
  { character: "茎", correct: "jīng", incorrect: "jìng", hint: "茎叶", level: "medium" },
  { character: "绢", correct: "juàn", incorrect: "juān", hint: "丝绢", level: "medium" },
  { character: "灼", correct: "zhuó", incorrect: "sháo", hint: "灼烧", level: "medium" },
  { character: "攥", correct: "zuàn", incorrect: "zuān", hint: "攥紧", level: "medium" },
  { character: "祀", correct: "sì", incorrect: "shì", hint: "祭祀", level: "medium" },
  { character: "廓", correct: "kuò", incorrect: "guō", hint: "轮廓", level: "medium" },
  { character: "捻", correct: "niǎn", incorrect: "liǎn", hint: "捻线", level: "medium" },
  { character: "铂", correct: "bó", incorrect: "bái", hint: "铂金", level: "medium" },
  { character: "蜕", correct: "tuì", incorrect: "tuō", hint: "蜕变", level: "medium" },
  { character: "龋", correct: "qǔ", incorrect: "yǔ", hint: "龋齿", level: "medium" },
  { character: "荫", correct: "yìn", incorrect: "yīn", hint: "绿树成荫", level: "medium" },
  { character: "泊", correct: "bó", incorrect: "pō", hint: "停泊", level: "medium" },
  { character: "殷", correct: "yīn", incorrect: "yān", hint: "殷切", level: "medium" },
  { character: "拓", correct: "tuò", incorrect: "tà", hint: "开拓", level: "medium" },
  { character: "颈", correct: "jǐng", incorrect: "jìng", hint: "颈椎", level: "medium" },
  { character: "咀", correct: "jǔ", incorrect: "zuǐ", hint: "咀嚼", level: "medium" },
  { character: "砾", correct: "lì", incorrect: "shuò", hint: "砾石", level: "medium" },
  { character: "谐", correct: "xié", incorrect: "jiē", hint: "和谐", level: "medium" },
  { character: "涸", correct: "hé", incorrect: "gù", hint: "干涸", level: "medium" },

  // ===== 高级 (hard) =====
  { character: "隽", correct: "juàn", incorrect: "jùn", hint: "隽永", level: "hard" },
  { character: "莅", correct: "lì", incorrect: "wèi", hint: "莅临", level: "hard" },
  { character: "嗔", correct: "chēn", incorrect: "zhēn", hint: "嗔怒", level: "hard" },
  { character: "谮", correct: "zèn", incorrect: "jiàn", hint: "谮言", level: "hard" },
  { character: "觊", correct: "jì", incorrect: "xī", hint: "觊觎", level: "hard" },
  { character: "觎", correct: "yú", incorrect: "yù", hint: "觊觎", level: "hard" },
  { character: "彧", correct: "yù", incorrect: "bīn", hint: "文采彧彧", level: "hard" },
  { character: "缱", correct: "qiǎn", incorrect: "jiǎn", hint: "缱绻", level: "hard" },
  { character: "绻", correct: "quǎn", incorrect: "juǎn", hint: "缱绻", level: "hard" },
  { character: "忖", correct: "cǔn", incorrect: "cūn", hint: "忖度", level: "hard" },
  { character: "饕", correct: "tāo", incorrect: "hào", hint: "饕餮", level: "hard" },
  { character: "餮", correct: "tiè", incorrect: "cān", hint: "饕餮", level: "hard" },
  { character: "赧", correct: "nǎn", incorrect: "hǎn", hint: "赧然", level: "hard" },
  { character: "踟", correct: "chí", incorrect: "zhī", hint: "踟蹰", level: "hard" },
  { character: "旖", correct: "yǐ", incorrect: "qí", hint: "旖旎", level: "hard" },
  { character: "旎", correct: "nǐ", incorrect: "ní", hint: "旖旎", level: "hard" },
  { character: "遽", correct: "jù", incorrect: "qú", hint: "遽然", level: "hard" },
];

export const LEVEL_LABELS: Record<WordChallenge['level'], string> = {
  easy: '初级',
  medium: '中级',
  hard: '高级',
};

export const LEVEL_DESCRIPTIONS: Record<WordChallenge['level'], string> = {
  easy: '日常易错音，适合热身',
  medium: '常见但容易混淆的读音',
  hard: '生僻字与高难度挑战',
};

export const LEVEL_COLORS: Record<WordChallenge['level'], string> = {
  easy: '#4ade80',
  medium: '#fbbf24',
  hard: '#f87171',
};

export const GRADE_MESSAGES = [
  { min: 95, label: '🏆 满分大师', message: '你的普通话功底令人惊叹！' },
  { min: 85, label: '🌟 声韵达人', message: '非常出色，再接再厉！' },
  { min: 70, label: '📖 勤学之星', message: '基础不错，继续加油！' },
  { min: 50, label: '🌱 成长之路', message: '还有进步空间，多多练习！' },
  { min: 0,  label: '💪 初出茅庐', message: '别灰心，知识在积累中成长！' },
];
