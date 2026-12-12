// 进度与纪念物（每棵树通关掉落一件）。同样 try/catch。
const KEY = 'trees2026.progress.v1';
let data = { seenOpening: false, mementos: {}, visits: {} };

try {
  const raw = localStorage.getItem(KEY);
  if (raw) data = { ...data, ...JSON.parse(raw) };
} catch (_) { /* 忽略 */ }

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (_) { /* 忽略 */ }
}

export const progress = {
  get seenOpening() { return data.seenOpening; },
  markOpeningSeen() { data.seenOpening = true; save(); },
  hasMemento(treeId) { return !!data.mementos[treeId]; },
  mementos() { return { ...data.mementos }; },
  addMemento(treeId, memento) {
    data.mementos[treeId] = { ...memento, at: Date.now() };
    save();
  },
  visit(treeId) { data.visits[treeId] = (data.visits[treeId] || 0) + 1; save(); }
};
