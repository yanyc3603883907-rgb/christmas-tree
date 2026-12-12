// 六棵树的登记表。滚轮的顺序就是这里的顺序。
// unlockAt：北京时间。未到时间滚轮上显示倒计时、不可进入。开发时加 ?unlock=all 跳过。

export const trees = [
  {
    id: 'spacex',
    title: '星舰',
    en: 'STARSHIP',
    subtitle: '堆叠 · 发射 · 回收',
    accent: '#c9ced6',
    unlockAt: null,
    load: () => import('./spacex/index.js')
  },
  {
    id: 'doubao',
    title: '豆包',
    en: 'DOUBAO',
    subtitle: '圣诞夜的客厅',
    accent: '#d8423a',
    unlockAt: null,
    load: () => import('./doubao/index.js')
  },
  {
    id: 'claude',
    title: '回信',
    en: 'CLAUDE',
    subtitle: '深夜的书桌',
    accent: '#d97757',
    unlockAt: null,
    load: () => import('./claude/index.js')
  },
  {
    id: 'gemini',
    title: '双子座流星雨',
    en: 'GEMINI',
    subtitle: '冬夜的山顶',
    accent: '#7b8cff',
    unlockAt: null,
    load: () => import('./gemini/index.js')
  },
  {
    id: 'gpt',
    title: '光在路上',
    en: 'GPT',
    subtitle: '日 · 月 · 星 · 地',
    accent: '#e8e8e8',
    unlockAt: null,
    load: () => import('./gpt/index.js')
  },
  {
    id: 'deepseek',
    title: '深度求索',
    en: 'DEEPSEEK',
    subtitle: '下潜一万米',
    accent: '#4d6bfe',
    unlockAt: null,
    load: () => import('./deepseek/index.js')
  }
];

const params = new URLSearchParams(location.search);

export function isUnlocked(tree, now = Date.now()) {
  if (params.get('unlock') === 'all') return true;
  return !tree.unlockAt || now >= Date.parse(tree.unlockAt);
}

export function getTree(id) {
  return trees.find((t) => t.id === id) || null;
}
