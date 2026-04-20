// the compressed range [a,b]; x = V[b] - V[a-1]*10^(b-a+1); multiply by the
// digit sum. O((m + q) log-ish) via direct prefix arrays
/**
 * @param {string} s
 * @param {number[][]} queries
 * @return {number[]}
 */
var sumAndMultiply = function (s, queries) {
  const MOD = 1000000007;
  const m = s.length;
  const cnt = new Int32Array(m + 1); // nonzero digits up to i
  const dsum = new Float64Array(m + 1); // sum of nonzero digits up to i
  const D = [];
  for (let i = 0; i < m; i++) {
    const d = s.charCodeAt(i) - 48;
    cnt[i + 1] = cnt[i] + (d > 0 ? 1 : 0);
    dsum[i + 1] = dsum[i] + d;
    if (d > 0) D.push(d);
  }
  const L = D.length;
  const V = new Float64Array(L + 1);
  const P10 = new Float64Array(L + 1);
  P10[0] = 1;
  for (let i = 0; i < L; i++) {
    V[i + 1] = (V[i] * 10 + D[i]) % MOD;
    P10[i + 1] = (P10[i] * 10) % MOD;
  }
  // (a*b) % MOD without 2^53 overflow: split a into 15-bit halves
  const mulmod = (a, b) => {
    const hi = Math.floor(a / 32768), lo = a % 32768;
    return ((hi * b % MOD) * 32768 + lo * b) % MOD;
  };
  const ans = new Array(queries.length);
  for (let qi = 0; qi < queries.length; qi++) {
    const l = queries[qi][0], r = queries[qi][1];
    const a = cnt[l], b = cnt[r + 1]; // compressed range [a, b-1]
    if (b === a) { ans[qi] = 0; continue; }
    const len = b - a;
    let x = (V[b] - mulmod(V[a], P10[len])) % MOD;
    if (x < 0) x += MOD;
    const sum = dsum[r + 1] - dsum[l];
    ans[qi] = (x * sum) % MOD;
  }
  return ans;
};
