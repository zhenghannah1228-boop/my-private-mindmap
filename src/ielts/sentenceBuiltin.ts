/**
 * 内置长难句示例:自拟的典型雅思阅读/听力句型,不是任何真实试题的逐字摘录,
 * 演示结构,方便你替换成自己做题时遇到的真实长难句。
 */

import type { LongSentence } from './sentenceTypes';

export const BUILTIN_LONG_SENTENCES: LongSentence[] = [
  {
    id: 'read-theory-dismissed',
    skill: 'reading',
    source: '示例',
    sentence:
      'The theory, which had been largely dismissed by mainstream economists until a series of financial crises forced a reconsideration of its central assumptions, now underpins much of the regulatory framework introduced in the past decade.',
    skeleton: 'The theory ... now underpins much of the regulatory framework introduced in the past decade.',
    breakdown:
      '"which had been largely dismissed by mainstream economists until a series of financial crises forced a reconsideration of its central assumptions" 是非限定性定语从句,修饰 the theory,用了被动语态 had been dismissed。\n从句里的 "until..." 是时间状语,说明「被忽视」这件事持续到什么时候为止。\n"introduced in the past decade" 是过去分词短语,修饰 regulatory framework,相当于 which was introduced in the past decade。',
    vocab: 'dismiss:否定、摒弃\nunderpin:构成...的基础,支撑\nregulatory framework:监管框架',
    translation:
      '这个理论曾在很长一段时间里被主流经济学家摒弃,直到一系列金融危机迫使人们重新审视其核心假设,如今它构成了过去十年所引入的监管框架的基础。',
  },
  {
    id: 'read-overfishing-emphatic',
    skill: 'reading',
    source: '示例',
    sentence:
      'It is only when the long-term consequences of overfishing become economically undeniable that governments tend to introduce the kind of restrictions that marine biologists have been recommending for decades.',
    skeleton: 'Governments tend to introduce the kind of restrictions ...',
    breakdown:
      '"It is only when ... that ..." 是强调句型,强调的是时间状语从句 "when the long-term consequences of overfishing become economically undeniable"。\n句尾的 "that marine biologists have been recommending for decades" 是限定性定语从句,修饰 restrictions。',
    vocab: 'undeniable:不可否认的\nmarine biologist:海洋生物学家',
    translation:
      '只有当过度捕捞的长期后果变得在经济上无法否认时,政府才倾向于引入海洋生物学家们几十年来一直在建议的那类限制措施。',
  },
  {
    id: 'read-archaeoastronomy-appositive',
    skill: 'reading',
    source: '示例',
    sentence:
      'Having spent much of the twentieth century dismissed as a peripheral curiosity, archaeoastronomy—the study of how ancient societies observed and interpreted the sky—has, in recent decades, gained a measure of academic respectability.',
    skeleton: 'Archaeoastronomy has gained a measure of academic respectability.',
    breakdown:
      '"Having spent much of the twentieth century dismissed as a peripheral curiosity" 是完成式分词状语,表让步,逻辑主语是 archaeoastronomy。\n破折号中间 "the study of how ancient societies observed and interpreted the sky" 是同位语,解释 archaeoastronomy 是什么。\n"in recent decades" 是插在主谓之间的时间状语插入语。',
    vocab: 'peripheral:边缘的、次要的\narchaeoastronomy:考古天文学\nrespectability:(学术上的)认可度',
    translation:
      '考古天文学——研究古代社会如何观测和解读天空的学科——在20世纪的大部分时间里曾被视为无关紧要的奇谈,但近几十年来已逐渐获得了一定程度的学术认可。',
  },
  {
    id: 'listen-correlation-what-clause',
    skill: 'listening',
    source: '示例',
    sentence:
      'What researchers have gradually come to realise, somewhat to their surprise, is that the correlation they had assumed to be causal turns out to be explained almost entirely by a third factor nobody had thought to measure.',
    skeleton: 'What researchers have come to realise is that the correlation turns out to be explained by a third factor.',
    breakdown:
      '"What researchers have gradually come to realise" 是 what 引导的主语从句。\n"is that the correlation ... turns out to be explained ... by a third factor ..." 中 that 引导的是表语从句。\n"they had assumed to be causal" 省略了关系代词,修饰 correlation;"nobody had thought to measure" 同样省略关系代词,修饰 a third factor。',
    vocab: 'correlation:相关性\ncausal:因果的',
    translation:
      '研究人员逐渐意识到(这让他们有些意外),他们原本以为存在因果关系的这种相关性,结果几乎完全可以用一个此前没人想到要测量的第三因素来解释。',
  },
  {
    id: 'listen-legislation-inversion',
    skill: 'listening',
    source: '示例',
    sentence:
      'Rarely does a single piece of legislation manage to satisfy both industry groups and environmental campaigners, yet that is precisely what this bill appears to have achieved.',
    skeleton: 'A single piece of legislation rarely manages to satisfy both sides, yet that is what this bill has achieved.',
    breakdown:
      '否定副词 Rarely 位于句首,引发部分倒装:does + 主语(a single piece of legislation)+ 动词原形(manage)。\n"yet that is precisely what this bill appears to have achieved" 中 that 指代前面整件「两边都满意」的事,what 引导表语从句。',
    vocab: 'legislation:立法、法规\ncampaigner:倡导者、活动人士',
    translation: '一项立法很少能同时让行业团体和环保倡导者都满意,然而这恰恰正是这项法案似乎已经做到的。',
  },
];
