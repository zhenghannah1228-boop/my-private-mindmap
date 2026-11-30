/**
 * 长难句分析状态:载入长句(内置 + 导入)、按技能筛选、揭晓拆解、标记已掌握、
 * 手动新建/编辑。独立于错题集的存储,互不干扰。
 */

import { create } from 'zustand';
import { BUILTIN_LONG_SENTENCES } from './sentenceBuiltin';
import { SENTENCE_PROMPT, type LongSentence, type SentenceSkill } from './sentenceTypes';

const IMPORT_KEY = 'mm_ielts_sentences_imported';
const MASTERED_KEY = 'mm_ielts_sentences_mastered';

interface Draft {
  skill: SentenceSkill;
  sentence: string;
  source: string;
  link: string;
  skeleton: string;
  breakdown: string;
  vocab: string;
  translation: string;
}

const EMPTY_DRAFT: Draft = {
  skill: 'reading',
  sentence: '',
  source: '',
  link: '',
  skeleton: '',
  breakdown: '',
  vocab: '',
  translation: '',
};

function newId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return 'manual-' + crypto.randomUUID();
  }
  return 'manual-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

export function isValidLongSentence(j: unknown): j is LongSentence {
  const x = j as Partial<LongSentence>;
  return !!(
    x &&
    typeof x.id === 'string' &&
    (x.skill === 'reading' || x.skill === 'listening') &&
    typeof x.sentence === 'string' &&
    typeof x.skeleton === 'string' &&
    typeof x.breakdown === 'string' &&
    typeof x.translation === 'string'
  );
}

function loadImported(): LongSentence[] {
  try {
    const raw = localStorage.getItem(IMPORT_KEY);
    const arr = raw ? (JSON.parse(raw) as LongSentence[]) : [];
    return Array.isArray(arr) ? arr.filter(isValidLongSentence) : [];
  } catch {
    return [];
  }
}

function saveImported(list: LongSentence[]) {
  try {
    localStorage.setItem(IMPORT_KEY, JSON.stringify(list));
  } catch {
    /* ignore */
  }
}

function loadMastered(): Set<string> {
  try {
    const raw = localStorage.getItem(MASTERED_KEY);
    const arr = raw ? (JSON.parse(raw) as string[]) : [];
    return new Set(Array.isArray(arr) ? arr : []);
  } catch {
    return new Set();
  }
}

function saveMastered(s: Set<string>) {
  try {
    localStorage.setItem(MASTERED_KEY, JSON.stringify([...s]));
  } catch {
    /* ignore */
  }
}

const BUILTIN_IDS = new Set(BUILTIN_LONG_SENTENCES.map((j) => j.id));

/** 内置句 + 本地存的覆盖/自定义句合并:本地存里有同 id 的版本(编辑过的内置句)就用那个覆盖 */
function mergeItems(stored: LongSentence[]): LongSentence[] {
  const overrides = new Map(stored.map((j) => [j.id, j]));
  return [
    ...stored.filter((j) => !BUILTIN_IDS.has(j.id)),
    ...BUILTIN_LONG_SENTENCES.map((b) => overrides.get(b.id) ?? b),
  ];
}

interface SentenceStore {
  items: LongSentence[];
  loaded: boolean;
  activeSkill: SentenceSkill | null; // null = 全部
  onlyUnmastered: boolean;
  activeId: string | null;
  revealed: boolean;
  mastered: Set<string>;
  status: string;
  creating: boolean;
  editingId: string | null;
  draftId: string;
  draft: Draft;
  createError: string;

  init: () => void;
  setSkill: (s: SentenceSkill | null) => void;
  toggleOnlyUnmastered: () => void;
  selectItem: (id: string) => void;
  exitItem: () => void;
  reveal: () => void;
  replay: () => void;
  toggleMastered: (id: string) => void;
  copyPrompt: () => Promise<void>;
  importFile: (file: File) => Promise<void>;
  startCreate: () => void;
  startEdit: (id: string) => void;
  cancelCreate: () => void;
  updateDraft: (patch: Partial<Draft>) => void;
  saveCreate: () => void;
}

export const useSentenceStore = create<SentenceStore>((set, get) => ({
  items: [],
  loaded: false,
  activeSkill: null,
  onlyUnmastered: false,
  activeId: null,
  revealed: false,
  mastered: new Set(),
  status: '',
  creating: false,
  editingId: null,
  draftId: '',
  draft: EMPTY_DRAFT,
  createError: '',

  init() {
    if (get().loaded) return;
    set({ items: mergeItems(loadImported()), mastered: loadMastered(), loaded: true });
  },

  setSkill(s) {
    set({ activeSkill: s });
  },
  toggleOnlyUnmastered() {
    set((st) => ({ onlyUnmastered: !st.onlyUnmastered }));
  },

  selectItem(id) {
    if (!get().items.some((j) => j.id === id)) return;
    set({ activeId: id, revealed: false });
  },

  exitItem() {
    set({ activeId: null, revealed: false });
  },

  reveal() {
    set({ revealed: true });
  },

  replay() {
    set({ revealed: false });
  },

  toggleMastered(id) {
    const m = new Set(get().mastered);
    if (m.has(id)) m.delete(id);
    else m.add(id);
    saveMastered(m);
    set({ mastered: m });
  },

  async copyPrompt() {
    try {
      await navigator.clipboard.writeText(SENTENCE_PROMPT);
      set({ status: '✓ 采集指令已复制' });
    } catch {
      set({ status: '复制失败,请手动选择' });
    }
    setTimeout(() => set({ status: '' }), 2600);
  },

  async importFile(file) {
    try {
      const data = JSON.parse(await file.text()) as unknown;
      const incoming = (Array.isArray(data) ? data : [data]).filter(isValidLongSentence);
      if (!incoming.length) {
        set({ status: '没有找到可用的长难句(检查 JSON 结构)' });
        setTimeout(() => set({ status: '' }), 3200);
        return;
      }
      const prev = loadImported().filter((j) => !incoming.some((n) => n.id === j.id));
      const next = [...incoming, ...prev];
      saveImported(next);
      set({ items: mergeItems(next), status: `✓ 导入 ${incoming.length} 句` });
      setTimeout(() => set({ status: '' }), 2600);
    } catch (e) {
      set({ status: '导入失败:' + ((e as Error).message || 'JSON 解析错误') });
      setTimeout(() => set({ status: '' }), 3600);
    }
  },

  startCreate() {
    set({ creating: true, editingId: null, activeId: null, draftId: newId(), draft: EMPTY_DRAFT, createError: '' });
  },

  startEdit(id) {
    const item = get().items.find((j) => j.id === id);
    if (!item) return;
    set({
      creating: true,
      editingId: id,
      draftId: id,
      draft: {
        skill: item.skill,
        sentence: item.sentence,
        source: item.source || '',
        link: item.link || '',
        skeleton: item.skeleton,
        breakdown: item.breakdown,
        vocab: item.vocab || '',
        translation: item.translation,
      },
      createError: '',
    });
  },

  cancelCreate() {
    set({ creating: false, editingId: null, createError: '' });
  },

  updateDraft(patch) {
    set((st) => ({ draft: { ...st.draft, ...patch }, createError: '' }));
  },

  saveCreate() {
    const d = get().draft;
    const sentence = d.sentence.trim();
    const skeleton = d.skeleton.trim();
    const breakdown = d.breakdown.trim();
    const translation = d.translation.trim();
    if (!sentence || !skeleton || !breakdown || !translation) {
      set({ createError: '原句 / 句子主干 / 结构拆解 / 参考翻译都是必填项' });
      return;
    }
    const editingId = get().editingId;
    const id = editingId || get().draftId || newId();
    const item: LongSentence = {
      id,
      skill: d.skill,
      sentence,
      source: d.source.trim() || undefined,
      link: d.link.trim() || undefined,
      skeleton,
      breakdown,
      vocab: d.vocab.trim() || undefined,
      translation,
    };
    const prev = loadImported().filter((j) => j.id !== id);
    const next = [item, ...prev];
    saveImported(next);
    set({
      items: mergeItems(next),
      creating: false,
      editingId: null,
      activeId: id,
      revealed: false,
      status: editingId ? '✓ 已更新长难句' : '✓ 已添加长难句',
    });
    setTimeout(() => set({ status: '' }), 2600);
  },
}));
