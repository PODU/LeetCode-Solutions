// running product. Products of two ~1e9 numbers exceed exact double range, so a split mulmod keeps modular
/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number}
 */
var xorAfterQueries = function (nums, queries) {
  const MOD = 1000000007;
  const n = nums.length;
  const mulmod = (a, b) => {
    // a, b in [0, MOD); split a into high 10-ish bits and low 20 bits (exact in double)
    const hi = Math.floor(a / 1048576);
    const lo = a - hi * 1048576;
    return ((hi * b % MOD) * 1048576 + lo * b) % MOD;
  };
  const modpow = (a, e) => { let r = 1; a %= MOD; while (e > 0) { if (e & 1) r = mulmod(r, a); a = mulmod(a, a); e = Math.floor(e / 2); } return r; };
  const invCache = new Map();
  const inv = (v) => { let c = invCache.get(v); if (c === undefined) { c = modpow(v, MOD - 2); invCache.set(v, c); } return c; };

  const B = Math.max(1, Math.floor(Math.sqrt(n)));
  const num = nums.map((x) => x % MOD);
  const smallByK = new Map();
  for (const [l, r, k, v] of queries) {
    if (k > B) {
      for (let idx = l; idx <= r; idx += k) num[idx] = (num[idx] * v) % MOD; // v small, exact
    } else {
      let g = smallByK.get(k);
      if (!g) { g = []; smallByK.set(k, g); }
      g.push([l, r, v]);
    }
  }

  const sMul = new Float64Array(n).fill(1);
  for (const [k, list] of smallByK) {
    const marks = [];
    for (const [l, r, v] of list) {
      sMul[l] = mulmod(sMul[l], v); marks.push(l);
      const cnt = Math.floor((r - l) / k) + 1;
      const endPos = l + cnt * k;
      if (endPos < n) { sMul[endPos] = mulmod(sMul[endPos], inv(v)); marks.push(endPos); }
    }
    for (let res = 0; res < k; res++) {
      let run = 1;
      for (let pos = res; pos < n; pos += k) {
        if (sMul[pos] !== 1) run = mulmod(run, sMul[pos]);
        if (run !== 1) num[pos] = mulmod(num[pos], run); // skip uncovered positions
      }
    }
    for (const p of marks) sMul[p] = 1;
  }

  let x = 0;
  for (const val of num) x ^= val;
  return x >>> 0;
};
