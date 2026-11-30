/**
 * 长难句分析:左侧按技能(阅读/听力)筛选 + 右侧「看原句 → 揭晓拆解」。
 * 比错题集少一层「题型合集」和「推理错因」,句子本身就是独立的卡片。
 * 复用笑点解析/错题集的卡片样式(.joke-card/.jk-/.mc-)。
 */

import { useEffect } from 'react';
import { SENTENCE_SKILLS, SENTENCE_SKILL_LABEL, type LongSentence, type SentenceSkill } from './sentenceTypes';
import { useSentenceStore } from './useSentenceStore';
import { BoxDoodle, Sparkle, Squiggle } from '../ui/doodles';
import { IconClip } from '../ui/icons';
import { Paragraphs } from '../ui/Paragraphs';

function SentenceRead({ item }: { item: LongSentence }) {
  const revealed = useSentenceStore((s) => s.revealed);
  const mastered = useSentenceStore((s) => s.mastered);
  const reveal = useSentenceStore((s) => s.reveal);
  const replay = useSentenceStore((s) => s.replay);
  const exitItem = useSentenceStore((s) => s.exitItem);
  const toggleMastered = useSentenceStore((s) => s.toggleMastered);
  const isMastered = mastered.has(item.id);

  return (
    <>
      <div className="joke-card">
        <div className="jk-head">
          <span className="jk-show">{SENTENCE_SKILL_LABEL[item.skill]}</span>
          {item.source && <span className="jk-ep">· {item.source}</span>}
          {item.link && (
            <a className="jk-ep ielts-link" href={item.link} target="_blank" rel="noreferrer">
              🔗 原文链接
            </a>
          )}
        </div>

        <div className="jk-block">
          <div className="jk-label">原句</div>
          <div className="jk-text">{item.sentence}</div>
        </div>

        {revealed ? (
          <>
            <div className="jk-block punch">
              <div className="jk-label">句子主干</div>
              <div className="jk-text">{item.skeleton}</div>
            </div>
            <div className="jk-block">
              <div className="jk-label">结构拆解</div>
              <div className="jk-text">
                <Paragraphs text={item.breakdown} />
              </div>
            </div>
            {item.vocab && (
              <div className="jk-block">
                <div className="jk-label">难词</div>
                <div className="jk-text">
                  <Paragraphs text={item.vocab} />
                </div>
              </div>
            )}
            <div className="jk-block">
              <div className="jk-label">参考翻译</div>
              <div className="jk-text">{item.translation}</div>
            </div>
          </>
        ) : (
          <button className="jk-reveal" onClick={reveal}>
            揭晓拆解
          </button>
        )}
      </div>

      {revealed && (
        <div className="mr-actions" style={{ marginTop: 18 }}>
          <button className={'mr-replay' + (isMastered ? ' on' : '')} onClick={() => toggleMastered(item.id)}>
            {isMastered ? '✓ 已掌握' : '标记已掌握'}
          </button>
          <button className="mr-replay" onClick={replay}>
            ↺ 再看一遍
          </button>
          <button className="mr-exit" onClick={exitItem}>
            换一句
          </button>
        </div>
      )}
      <div className="meme-tip">
        {revealed ? '对照一下:自己切分的主干和修饰成分,跟拆解一致吗?' : '先自己试着切分主干和修饰成分,再揭晓对照。'}
      </div>
    </>
  );
}

function SentenceCreateForm() {
  const draft = useSentenceStore((s) => s.draft);
  const editingId = useSentenceStore((s) => s.editingId);
  const createError = useSentenceStore((s) => s.createError);
  const updateDraft = useSentenceStore((s) => s.updateDraft);
  const saveCreate = useSentenceStore((s) => s.saveCreate);
  const cancelCreate = useSentenceStore((s) => s.cancelCreate);

  return (
    <div className="joke-card ielts-form">
      <div className="jk-block">
        <div className="jk-label">技能</div>
        <div className="ielts-skill-row">
          {SENTENCE_SKILLS.map((s) => (
            <button
              key={s.key}
              type="button"
              className={'mq-factor ielts-skill-btn' + (draft.skill === s.key ? ' on' : '')}
              onClick={() => updateDraft({ skill: s.key })}
            >
              <span className="mqf-label">{s.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="jk-block">
        <div className="jk-label">来源(可选)</div>
        <input
          className="ielts-input"
          value={draft.source}
          onChange={(e) => updateDraft({ source: e.target.value })}
          placeholder="如 剑16 Test 2 Passage 3;拿不准就留空"
        />
      </div>

      <div className="jk-block">
        <div className="jk-label">网页链接(可选)</div>
        <input
          className="ielts-input"
          value={draft.link}
          onChange={(e) => updateDraft({ link: e.target.value })}
          placeholder="原文出处 / 在线真题页的 URL"
        />
      </div>

      <div className="jk-block">
        <div className="jk-label">原句 *</div>
        <textarea
          className="ielts-textarea"
          rows={3}
          value={draft.sentence}
          onChange={(e) => updateDraft({ sentence: e.target.value })}
          placeholder="完整的原句"
        />
      </div>

      <div className="jk-block">
        <div className="jk-label">句子主干 *</div>
        <textarea
          className="ielts-textarea"
          rows={2}
          value={draft.skeleton}
          onChange={(e) => updateDraft({ skeleton: e.target.value })}
          placeholder="去掉修饰成分后的核心主谓宾"
        />
      </div>

      <div className="jk-block">
        <div className="jk-label">结构拆解 *</div>
        <textarea
          className="ielts-textarea"
          rows={4}
          value={draft.breakdown}
          onChange={(e) => updateDraft({ breakdown: e.target.value })}
          placeholder="从句/插入语/修饰成分逐条说明,换行分点"
        />
      </div>

      <div className="jk-block">
        <div className="jk-label">难词(可选)</div>
        <textarea
          className="ielts-textarea"
          rows={2}
          value={draft.vocab}
          onChange={(e) => updateDraft({ vocab: e.target.value })}
          placeholder="难词 + 释义,换行分点"
        />
      </div>

      <div className="jk-block">
        <div className="jk-label">参考翻译 *</div>
        <textarea
          className="ielts-textarea"
          rows={2}
          value={draft.translation}
          onChange={(e) => updateDraft({ translation: e.target.value })}
        />
      </div>

      {createError && <div className="ielts-form-error">{createError}</div>}

      <div className="mr-actions">
        <button className="jk-reveal" onClick={saveCreate}>
          {editingId ? '保存修改' : '保存长难句'}
        </button>
        <button className="mr-exit" onClick={cancelCreate}>
          取消
        </button>
      </div>
    </div>
  );
}

/** 按技能分装进两个「箱子」:阅读 / 听力,箱子里直接是句子卡片(长难句不需要题型合集这层) */
function SentenceChooser() {
  const items = useSentenceStore((s) => s.items);
  const activeSkill = useSentenceStore((s) => s.activeSkill);
  const onlyUnmastered = useSentenceStore((s) => s.onlyUnmastered);
  const mastered = useSentenceStore((s) => s.mastered);
  const selectItem = useSentenceStore((s) => s.selectItem);

  const shown = items
    .filter((j) => !activeSkill || j.skill === activeSkill)
    .filter((j) => !onlyUnmastered || !mastered.has(j.id));

  const boxes = SENTENCE_SKILLS.map((s) => ({
    skill: s.key,
    label: s.label,
    items: shown.filter((j) => j.skill === s.key),
  })).filter((b) => b.items.length > 0);

  return (
    <div className="meme-chooser">
      <p className="mc-intro">
        先看<b>原句</b>,自己试着切分<b>主干</b>和修饰成分,再揭晓<b>结构拆解</b>、难词和
        <b>参考翻译</b>对照——没有推理步骤,直接对答案。
      </p>
      {boxes.length === 0 ? (
        <div className="empty">
          <div className="empty-sub">这个筛选下还没有长难句,换个技能看看,或导入 / 复制采集指令收集几句。</div>
        </div>
      ) : (
        boxes.map((box) => (
          <div className="ielts-box" key={box.skill}>
            <div className="ielts-box-head">
              <BoxDoodle size={34} className="ielts-box-ico" />
              <span className="ielts-box-label">{box.label}</span>
              <span className="ielts-box-count">{box.items.length} 句</span>
            </div>
            <div className="mc-grid">
              {box.items.map((j) => (
                <button key={j.id} className="mc-card" onClick={() => selectItem(j.id)}>
                  <div className="mcc-title">
                    {j.source || '未标注来源'}
                    {mastered.has(j.id) && <span className="fc-tag" style={{ marginLeft: 8 }}>✓ 已掌握</span>}
                  </div>
                  <div className="mcc-sum">{j.sentence.length > 56 ? j.sentence.slice(0, 56) + '…' : j.sentence}</div>
                  <div className="mcc-foot">复盘 →</div>
                </button>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export function Sentences() {
  const items = useSentenceStore((s) => s.items);
  const activeSkill = useSentenceStore((s) => s.activeSkill);
  const onlyUnmastered = useSentenceStore((s) => s.onlyUnmastered);
  const mastered = useSentenceStore((s) => s.mastered);
  const activeId = useSentenceStore((s) => s.activeId);
  const status = useSentenceStore((s) => s.status);
  const creating = useSentenceStore((s) => s.creating);
  const editingId = useSentenceStore((s) => s.editingId);
  const init = useSentenceStore((s) => s.init);
  const setSkill = useSentenceStore((s) => s.setSkill);
  const toggleOnlyUnmastered = useSentenceStore((s) => s.toggleOnlyUnmastered);
  const exitItem = useSentenceStore((s) => s.exitItem);
  const copyPrompt = useSentenceStore((s) => s.copyPrompt);
  const importFile = useSentenceStore((s) => s.importFile);
  const startCreate = useSentenceStore((s) => s.startCreate);
  const startEdit = useSentenceStore((s) => s.startEdit);
  const cancelCreate = useSentenceStore((s) => s.cancelCreate);

  useEffect(() => {
    init();
  }, [init]);

  const active = activeId ? items.find((j) => j.id === activeId) ?? null : null;
  const countOf = (sk: SentenceSkill) => items.filter((j) => j.skill === sk).length;

  return (
    <>
      <div id="side">
        <div className="sh">长难句</div>
        <div id="nav">
          <div className={'navitem' + (activeSkill === null ? ' on' : '')} onClick={() => setSkill(null)}>
            <span className="nm">全部</span>
            <span className="cnt">{items.length}</span>
          </div>
          {SENTENCE_SKILLS.map((s) => (
            <div key={s.key} className={'navitem' + (activeSkill === s.key ? ' on' : '')} onClick={() => setSkill(s.key)}>
              <span className="nm">{s.label}</span>
              {countOf(s.key) > 0 && <span className="cnt">{countOf(s.key)}</span>}
            </div>
          ))}
          <div className={'navitem' + (onlyUnmastered ? ' on' : '')} onClick={toggleOnlyUnmastered}>
            <span className="nm">仅看待复习</span>
            <span className="cnt">{items.length - mastered.size > 0 ? items.length - mastered.size : 0}</span>
          </div>
        </div>
        <div id="ielts-foot">
          <button className="import-btn" onClick={startCreate}>
            ＋ 手动新建长难句
          </button>
          <button className="collect-btn" onClick={copyPrompt} title="复制采集指令,交给任意 AI 整理更多长难句">
            <IconClip size={16} /> 复制采集指令
          </button>
          <label className="import-btn" style={{ cursor: 'pointer' }}>
            ＋ 导入长难句 JSON
            <input
              type="file"
              accept=".json,application/json"
              style={{ display: 'none' }}
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) void importFile(f);
                e.target.value = '';
              }}
            />
          </label>
          {status && <div className="reading-status">{status}</div>}
        </div>
      </div>

      <div id="ielts-main">
        <div className="lib-head">
          <h2>
            {creating ? (editingId ? '编辑长难句' : '新建长难句') : active ? '长难句复盘' : '长难句分析'}
            <Sparkle className="head-sparkle" />
            <Squiggle className="head-squiggle" />
          </h2>
          {creating ? (
            <button className="meme-exit-link" onClick={cancelCreate}>
              ← 取消
            </button>
          ) : (
            active && (
              <>
                <button className="meme-exit-link" onClick={() => startEdit(active.id)}>
                  ✎ 编辑
                </button>
                <button className="meme-exit-link" onClick={exitItem}>
                  ← 全部长难句
                </button>
              </>
            )
          )}
        </div>

        {creating ? <SentenceCreateForm /> : active ? <SentenceRead item={active} /> : <SentenceChooser />}
      </div>
    </>
  );
}
