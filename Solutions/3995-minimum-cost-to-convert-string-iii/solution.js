// every rule matches against the original source. DP over positions:
// (char or '*'), dp[i+L] = min(dp[i] + cost + #stars). O(n * rules * L)
/**
 * @param {string} source
 * @param {string} target
 * @param {string[][]} rules
 * @param {number[]} costs
 * @return {number}
 */
var minCost = function (source, target, rules, costs) {
  const n = source.length;
  const R = rules.length;
  const pats = [], reps = [], base = [];
  for (let r = 0; r < R; r++) {
    const p = rules[r][0];
    let st = 0;
    for (const c of p) if (c === '*') st++;
    pats.push(p);
    reps.push(rules[r][1]);
    base.push(costs[r] + st);
  }
  const dp = new Array(n + 1).fill(Infinity);
  dp[0] = 0;
  for (let i = 0; i < n; i++) {
    const cur = dp[i];
    if (cur === Infinity) continue;
    if (source[i] === target[i] && cur < dp[i + 1]) dp[i + 1] = cur;
    for (let r = 0; r < R; r++) {
      const p = pats[r], L = p.length;
      if (i + L > n) continue;
      const cost = cur + base[r];
      if (cost >= dp[i + L]) continue;
      const q = reps[r];
      let ok = true;
      for (let j = 0; j < L; j++) {
        if (q.charCodeAt(j) !== target.charCodeAt(i + j)) { ok = false; break; }
      }
      if (!ok) continue;
      for (let j = 0; j < L; j++) {
        const pc = p.charCodeAt(j);
        if (pc !== 42 && pc !== source.charCodeAt(i + j)) { ok = false; break; }
      }
      if (ok) dp[i + L] = cost;
    }
  }
  return dp[n] === Infinity ? -1 : dp[n];
};
