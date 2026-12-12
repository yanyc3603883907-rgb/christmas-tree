const day = 86400000;
const beijingDay = t => Math.floor((t + 8*3600000) / day);
export function countdown(tree) {
  const at = Date.parse(tree.unlockAt);
  const date = new Date(at + 8*3600000);
  return `${date.getUTCMonth()+1} 月 ${date.getUTCDate()} 日 · 还有 ${beijingDay(at)-beijingDay(Date.now())} 天`;
}

