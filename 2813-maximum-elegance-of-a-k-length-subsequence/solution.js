// sort by profit desc, take top k. Then swap out duplicate-category items (a stack
/**
 * @param {number[][]} items
 * @param {number} k
 * @return {number}
 */
var findMaximumElegance = function (items, k) {
  items.sort((a, b) => b[0] - a[0]);
  let totalProfit = 0;
  const seen = new Set();
  const dupStack = [];
  for (let i = 0; i < k; i++) {
    const [p, c] = items[i];
    totalProfit += p;
    if (seen.has(c)) dupStack.push(p);
    else seen.add(c);
  }
  let best = totalProfit + seen.size * seen.size;
  for (let i = k; i < items.length; i++) {
    const [p, c] = items[i];
    if (seen.has(c) || dupStack.length === 0) continue;
    totalProfit += p - dupStack.pop();
    seen.add(c);
    const el = totalProfit + seen.size * seen.size;
    if (el > best) best = el;
  }
  return best;
};
