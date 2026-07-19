// gains per index form decreasing arithmetic sequences; take the top-m
// positive gains. Binary search threshold T = smallest value with
// count(gains >= T) <= m; sum those via arithmetic series (mod p with split
/**
 * @param {number[]} value
 * @param {number[]} decay
 * @param {number} m
 * @return {number}
 */
var maxTotalValue = function (value, decay, m) {
  const MOD = 1000000007;
  const n = value.length;
  const mulmod = (x, y) => {
    x %= MOD; y %= MOD;
    const hi = Math.floor(x / 32768), lo = x % 32768;
    return ((hi * y % MOD) * 32768 + lo * y) % MOD;
  };
  const INV2 = 500000004;
  const count = (T) => {
    let c = 0;
    for (let i = 0; i < n; i++) {
      if (value[i] >= T) c += Math.floor((value[i] - T) / decay[i]) + 1;
    }
    return c;
  };
  // smallest T >= 1 with count(T) <= m
  let lo = 1, hi = 1000000001;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (count(mid) <= m) hi = mid;
    else lo = mid + 1;
  }
  const T = lo;
  let taken = 0;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    if (value[i] < T) continue;
    const c = Math.floor((value[i] - T) / decay[i]) + 1;
    taken += c;
    // series: c terms v, v-d, ..., v-(c-1)d
    const cm = c % MOD;
    let s = mulmod(cm, value[i]);
    const tri = mulmod(mulmod(cm, (c - 1) % MOD), INV2);
    s = (s - mulmod(tri, decay[i]) % MOD + MOD) % MOD;
    sum = (sum + s) % MOD;
  }
  if (T > 1) {
    const rem = m - taken;
    if (rem > 0) {
      const avail = count(T - 1) - taken; // gains exactly T-1
      const use = Math.min(rem, avail);
      sum = (sum + mulmod(use % MOD, T - 1)) % MOD;
    }
  }
  return sum;
};
