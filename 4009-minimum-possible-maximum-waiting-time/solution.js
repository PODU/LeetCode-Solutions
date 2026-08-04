// car i is allowed when car i-1 starts, so relative to the current allowed
// most 20 (one service). State (i, fuel used on dispenser 0, w0, w1) — about
/**
 * @param {number[]} demand
 * @param {number[]} fuel
 * @return {number}
 */
var minMaxWaitingTime = function (demand, fuel) {
  const n = demand.length;
  const F0 = fuel[0], F1 = fuel[1];
  const prefix = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + demand[i];
  const memo = new Map();
  // returns [served, maxWait] best from car i
  const rec = (i, used0, w0, w1) => {
    if (i === n) return [0, 0];
    const key = ((i * 51 + used0) * 21 + w0) * 21 + w1;
    const hit = memo.get(key);
    if (hit) return hit;
    const d = demand[i];
    const used1 = prefix[i] - used0;
    let best = [0, 0];
    if (F0 - used0 >= d) {
      const sub = rec(i + 1, used0 + d, d, Math.max(0, w1 - w0));
      const cand = [1 + sub[0], Math.max(w0, sub[1])];
      if (cand[0] > best[0] || (cand[0] === best[0] && cand[1] < best[1])) best = cand;
    }
    if (F1 - used1 >= d) {
      const sub = rec(i + 1, used0, Math.max(0, w0 - w1), d);
      const cand = [1 + sub[0], Math.max(w1, sub[1])];
      if (cand[0] > best[0] || (cand[0] === best[0] && cand[1] < best[1])) best = cand;
    }
    memo.set(key, best);
    return best;
  };
  const [served, maxWait] = rec(0, 0, 0, 0);
  return served === 0 ? -1 : maxWait;
};
