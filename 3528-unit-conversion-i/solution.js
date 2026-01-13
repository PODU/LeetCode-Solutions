// the conversions form a tree rooted at unit 0 (unique path from 0 to every unit). BFS from 0,
/**
 * @param {number[][]} conversions
 * @return {number[]}
 */
var baseUnitConversions = function (conversions) {
  const MOD = 1000000007n;
  const n = conversions.length + 1;
  const head = new Int32Array(n).fill(-1);
  const nxt = new Int32Array(conversions.length);
  const to = new Int32Array(conversions.length);
  const w = new Array(conversions.length);
  for (let i = 0; i < conversions.length; i++) {
    const [s, t, f] = conversions[i];
    to[i] = t; w[i] = BigInt(f % 1000000007); nxt[i] = head[s]; head[s] = i;
  }
  const res = new Array(n).fill(0n);
  res[0] = 1n;
  const queue = new Int32Array(n);
  let qh = 0, qt = 0;
  queue[qt++] = 0;
  while (qh < qt) {
    const u = queue[qh++];
    for (let e = head[u]; e !== -1; e = nxt[e]) {
      const v = to[e];
      res[v] = (res[u] * w[e]) % MOD;
      queue[qt++] = v;
    }
  }
  return res.map(Number);
};
