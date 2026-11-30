# 项目约定（给 Claude 的长期指令）

## 迷因搜集：自动内置并推送（用户长期授权,无需逐次确认）

当用户让我「搜集 / 收集某个 meme」时,默认走完整流程,**不必再问确认**:

1. 产出该迷因的探踪 JSON（结构见 `src/meme/types.ts` 的 `MEME_PROMPT`;
   字段真实可查,拿不准的时间/出处标「存疑」,不编造会失效的图片直链——
   `image.url` 拿不准就省略,交给用户自己贴真图）。
2. 把它加成**内置迷因**:追加到 `src/meme/builtin.ts` 的 `BUILTIN_MEMES`
   （沿用同样的站点/链接/factors/analysis 结构;可给站点配 `art` key,
   art 插画在 `src/meme/art.tsx`,没有合适的就不配）。
3. `npm run build` 通过 + 必要时 Playwright 自检(零控制台错误)。
4. 提交并推到开发分支 `claude/adhd-mindmap-refactor-b8nill`。
5. 回话里简述加了哪个迷因、几个站点即可。

要点:自动执行到「已推送」,中途不打断用户;只有当迷因史实明显存疑、
或结构无法自洽时才回来问。

## 开发分支

所有改动开发并推送到 `claude/adhd-mindmap-refactor-b8nill`;draft PR #1
长期维护。除非用户明确同意,不推其它分支。

## 迷因探踪模块速览

- 数据模型 / 采集指令:`src/core`(公共)、`src/meme/types.ts`
- 内置迷因:`src/meme/builtin.ts`;手绘示意插画:`src/meme/art.tsx`
- 状态:`src/meme/useMemeStore.ts`（内置 + 导入迷因、真图覆盖、注释、进度）
- 界面:`src/meme/MemeTracking.tsx`
- 全站严格黑白 + 手绘风;图片二进制存 IndexedDB,元数据/注释存 localStorage

## 笑点解析模块速览(与迷因探踪并列的「解析类」玩法)

- 拆解欧美情景喜剧笑点:铺垫 → 揭晓笑点 → 猜喜剧技巧 → 对照解析
- 数据模型 / 采集指令:`src/meme/... ` 无关,见 `src/comedy/types.ts`
- 内置笑点:`src/comedy/builtin.ts`(只做短引用 + 描述,不搬长台词)
- 状态:`src/comedy/useComedyStore.ts`;界面:`src/comedy/Comedy.tsx`
- 复用迷因的选单/推理/结局样式(`.mc-/.mq-/.mr-`)

## 大厂黑话看板速览(语料库,非游戏)

- 收集互联网大厂黑话:黑话词 →「人话」翻译 + 例句 + 分类,可分类/搜索/导入
- 数据模型 / 采集指令:`src/jargon/types.ts`;内置词条:`src/jargon/builtin.ts`
- 状态:`src/jargon/useJargonStore.ts`;界面:`src/jargon/Jargon.tsx`
- 复用发现看板的卡片流样式(`.feed`);导入词条存 localStorage

## 雅思错题集速览(与笑点解析同源的「解析类」玩法)

- `src/ielts/Ielts.tsx` 是整个雅思板块的入口,顶部一排小标签切「错题」/「长难句」
  两个子板块,各自独立的状态和 localStorage,互不干扰。

### 错题子板块

- 按听力/阅读/写作/口语收集错题:原题 → 揭晓正确答案 → 猜错因/知识点 → 对照解析
- 首页按技能分装进四个手绘箱子(`BoxDoodle`,见 `src/ui/doodles.tsx`),箱子里是
  题型合集卡片(同题型的新题自动并入,不在首页另开方块),点进合集才是具体题目列表
- 数据模型 / 采集指令:`src/ielts/types.ts`;内置错题示例:`src/ielts/builtin.ts`
- 状态:`src/ielts/useIeltsStore.ts`(内置 + 导入错题、按技能筛选、已掌握标记、
  手动新建/编辑、原题截图粘贴、`mergeItems` 让编辑内置题的本地覆盖也能生效)
- 界面:`WrongQuestions`(定义在 `Ielts.tsx` 内);复用笑点解析的选单/推理/结局
  样式(`.mc-/.mq-/.mr-`)

### 长难句子板块(没有「猜错因」这层,直接对答案)

- 收集阅读/听力里的长难句:原句(自己先试着切主干)→ 揭晓句子主干 + 结构拆解 +
  难词 + 参考翻译
- 首页按阅读/听力分装进两个箱子,箱子里直接是句子卡片(长难句不需要题型合集这层)
- 数据模型 / 采集指令:`src/ielts/sentenceTypes.ts`;内置示例:
  `src/ielts/sentenceBuiltin.ts`(自拟句子,不摘抄真实试题原文)
- 状态:`src/ielts/useSentenceStore.ts`;界面:`src/ielts/Sentences.tsx`

### 共用

- 长解析/长结构拆解按换行自动分段,见 `src/ui/Paragraphs.tsx`(`white-space: pre-wrap`
  + 按行拆 `<p>`),避免长文字堆成一整块
- 导入内容和「已掌握」标记都存 localStorage
