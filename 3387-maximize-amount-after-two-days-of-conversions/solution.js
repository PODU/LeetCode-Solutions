// each day's rates form a consistent conversion graph (with reverse edges at 1/rate), so the amount
// of any reachable currency is fixed. On day 1, BFS from the initial currency to get amt1[c] = units
// per 1 initial; converting amt of c back to initial yields amt / val2[c]. The best final amount is
/**
 * @param {string} initialCurrency
 * @param {string[][]} pairs1
 * @param {number[]} rates1
 * @param {string[][]} pairs2
 * @param {number[]} rates2
 * @return {number}
 */
var maxAmount = function (initialCurrency, pairs1, rates1, pairs2, rates2) {
  const reach = (pairs, rates) => {
    const g = new Map();
    const addEdge = (a, b, r) => { if (!g.has(a)) g.set(a, []); g.get(a).push([b, r]); };
    for (let i = 0; i < pairs.length; i++) {
      addEdge(pairs[i][0], pairs[i][1], rates[i]);
      addEdge(pairs[i][1], pairs[i][0], 1 / rates[i]);
    }
    const amt = new Map();
    amt.set(initialCurrency, 1);
    const q = [initialCurrency];
    let h = 0;
    while (h < q.length) {
      const u = q[h++];
      const cur = amt.get(u);
      for (const [v, r] of (g.get(u) || [])) {
        if (!amt.has(v)) { amt.set(v, cur * r); q.push(v); }
      }
    }
    return amt;
  };
  const amt1 = reach(pairs1, rates1);
  const val2 = reach(pairs2, rates2);
  let ans = 1; // do nothing
  for (const [c, a] of amt1) {
    if (val2.has(c)) { const cand = a / val2.get(c); if (cand > ans) ans = cand; }
  }
  return ans;
};
