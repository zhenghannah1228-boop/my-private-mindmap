/**
 * 长难句分析:挑一句阅读/听力材料里的长难句,先自己试着拆主干和修饰成分,
 * 再揭晓结构拆解、难词和参考翻译——比错题的「铺垫→揭晓」更轻,没有错因推理步骤。
 */

export type SentenceSkill = 'reading' | 'listening';

export const SENTENCE_SKILLS: { key: SentenceSkill; label: string }[] = [
  { key: 'reading', label: '阅读' },
  { key: 'listening', label: '听力' },
];

export const SENTENCE_SKILL_LABEL: Record<SentenceSkill, string> = Object.fromEntries(
  SENTENCE_SKILLS.map((s) => [s.key, s.label])
) as Record<SentenceSkill, string>;

export interface LongSentence {
  id: string;
  skill: SentenceSkill;
  /** 原句 */
  sentence: string;
  /** 可选:来源,如「剑16 Test 2 Passage 3」;拿不准就标「存疑」或留空 */
  source?: string;
  /** 可选:网页链接 */
  link?: string;
  /** 句子主干(去掉修饰成分后的主谓宾骨架) */
  skeleton: string;
  /** 结构拆解:从句、插入语、修饰成分逐条说明(换行分点) */
  breakdown: string;
  /** 可选:难词 + 释义(换行分点) */
  vocab?: string;
  /** 参考翻译 */
  translation: string;
}

/** 「复制采集指令」复制这段:交给任意 AI 或自己整理一批长难句 JSON */
export const SENTENCE_PROMPT = `雅思长难句分析 · 采集指令

请帮我把雅思阅读/听力材料里读不顺的长难句,整理成可练习的「长难句 JSON」。我会在一个小工具里:先看原句自己试着切分主干和修饰成分,再揭晓结构拆解、难词和参考翻译对照。

要求真实、来自我自己的练习记录;拿不准的来源就标「存疑」或留空,别编造,也别整段摘抄受版权保护的长文章,只取一两句。

请输出一个 JSON 数组,每个元素:
{
  "id": "<唯一英文短id,如 read-2024-historian-gap>",
  "skill": "reading | listening",
  "sentence": "<原句全文>",
  "source": "<可选,来源,如 剑16 Test 2 Passage 3 / 存疑>",
  "link": "<可选,网页链接>",
  "skeleton": "<句子主干:去掉修饰成分后的核心主谓宾>",
  "breakdown": "<结构拆解,换行分点说明每个从句/插入语/修饰成分是什么、修饰谁>",
  "vocab": "<可选,难词 + 释义,换行分点>",
  "translation": "<参考翻译>"
}

一次给 5–8 条,尽量覆盖不同句型(定语从句、同位语、倒装、分词状语等),别和已有句子重复。`;
