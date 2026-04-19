export interface WordChallenge {
  character: string;
  correct: string;
  incorrect: string;
  hint: string;
}

export const WORD_LIST: WordChallenge[] = [
  { character: "颌", correct: "hé", incorrect: "gé", hint: "下颌" },
  { character: "茎", correct: "jīng", incorrect: "jìng", hint: "茎叶" },
  { character: "拨", correct: "bō", incorrect: "bá", hint: "拨动" },
  { character: "绢", correct: "juàn", incorrect: "juān", hint: "丝绢" },
  { character: "灼", correct: "zhuó", incorrect: "sháo", hint: "灼烧" },
  { character: "攥", correct: "zuàn", incorrect: "zuān", hint: "攥紧" },
  { character: "祀", correct: "sì", incorrect: "shì", hint: "祭祀" },
  { character: "弗", correct: "fú", incorrect: "fó", hint: "弗如" },
  { character: "廓", correct: "kuò", incorrect: "guō", hint: "轮廓" },
  { character: "捻", correct: "niǎn", incorrect: "liǎn", hint: "捻线" },
  { character: "俏", correct: "qiào", incorrect: "qiāo", hint: "俏丽" },
  { character: "晤", correct: "wù", incorrect: "wū", hint: "会晤" },
  { character: "锄", correct: "chú", incorrect: "cú", hint: "锄头" },
  { character: "铂", correct: "bó", incorrect: "bái", hint: "铂金" },
  { character: "蜕", correct: "tuì", incorrect: "tuō", hint: "蜕变" },
];

export const GRADE_MESSAGES = [
  { min: 95, label: '🏆 满分大师', message: '你的普通话功底令人惊叹！' },
  { min: 85, label: '🌟 声韵达人', message: '非常出色，再接再厉！' },
  { min: 70, label: '📖 勤学之星', message: '基础不错，继续加油！' },
  { min: 50, label: '🌱 成长之路', message: '还有进步空间，多多练习！' },
  { min: 0,  label: '💪 初出茅庐', message: '别灰心，知识在积累中成长！' },
];
