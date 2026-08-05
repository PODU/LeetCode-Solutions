// conversion costs. dp[i] = min cost for suffix i: skip when chars equal, or
// apply a substitution of any node length starting at i (substring lookup via
/**
 * @param {string} source
 * @param {string} target
 * @param {string[]} original
 * @param {string[]} changed
 * @param {number[]} cost
 * @return {number}
 */
var minimumCost = function (source, target, original, changed, cost) {
  const id = new Map();
  const strs = [];
  const getId = (s) => {
    if (!id.has(s)) { id.set(s, strs.length); strs.push(s); }
    return id.get(s);
  };
  for (const s of original) getId(s);
  for (const s of changed) getId(s);
  const V = strs.length;
  const d = Array.from({ length: V }, (_, i) =>
    new Float64Array(V).fill(Infinity));
  for (let i = 0; i < V; i++) d[i][i] = 0;
  for (let i = 0; i < original.length; i++) {
    const a = id.get(original[i]), b = id.get(changed[i]);
    if (cost[i] < d[a][b]) d[a][b] = cost[i];
  }
  for (let k = 0; k < V; k++)
    for (let i = 0; i < V; i++) {
      if (d[i][k] === Infinity) continue;
      for (let j = 0; j < V; j++)
        if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];
    }
  const n = source.length;
  const B1 = 131n, M1 = 1000000007n;
  const hashArr = (str) => {
    const h = new Array(n + 1).fill(0n);
    for (let i = 0; i < n; i++) h[i + 1] = (h[i] * B1 + BigInt(str.charCodeAt(i))) % M1;
    return h;
  };
  const pow1 = new Array(n + 1).fill(1n);
  for (let i = 1; i <= n; i++) pow1[i] = pow1[i - 1] * B1 % M1;
  const hs = hashArr(source), ht = hashArr(target);
  const sub = (h, l, r) => ((h[r] - h[l] * pow1[r - l] % M1) % M1 + M1) % M1;
  // node hash maps per length
  const byLen = new Map(); // len -> Map(hash -> [idx,...])
  for (let i = 0; i < V; i++) {
    const s = strs[i];
    let h = 0n;
    for (let c = 0; c < s.length; c++) h = (h * B1 + BigInt(s.charCodeAt(c))) % M1;
    if (!byLen.has(s.length)) byLen.set(s.length, new Map());
    const m = byLen.get(s.length);
    const key = h.toString();
    if (!m.has(key)) m.set(key, []);
    m.get(key).push(i);
  }
  const lens = [...byLen.keys()];
  const dp = new Float64Array(n + 1).fill(Infinity);
  dp[n] = 0;
  for (let i = n - 1; i >= 0; i--) {
    if (source[i] === target[i]) dp[i] = dp[i + 1];
    for (const L of lens) {
      if (i + L > n || dp[i + L] === Infinity) continue;
      const m = byLen.get(L);
      const ks = sub(hs, i, i + L).toString();
      const kt = sub(ht, i, i + L).toString();
      const srcIds = m.get(ks), tgtIds = m.get(kt);
      if (!srcIds || !tgtIds) continue;
      let bestD = Infinity;
      for (const a of srcIds) {
        if (strs[a] !== source.substring(i, i + L)) continue;
        for (const b of tgtIds) {
          if (strs[b] !== target.substring(i, i + L)) continue;
          if (d[a][b] < bestD) bestD = d[a][b];
        }
      }
      if (bestD !== Infinity) {
        const cand = dp[i + L] + bestD;
        if (cand < dp[i]) dp[i] = cand;
      }
    }
  }
  return dp[0] === Infinity ? -1 : dp[0];
};
