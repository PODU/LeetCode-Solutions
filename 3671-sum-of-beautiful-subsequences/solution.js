// beauty summed over all g equals sum over g of g * (count of strictly increasing subsequences whose gcd is exactly
// that sum equals sum_d phi(d) * G[d], where G[d] = number of strictly increasing subsequences (index order, strictly
// increasing values) built only from elements divisible by d — because a subsequence with gcd G contributes phi(d)
// for each d dividing G, i.e. exactly its gcd
//
// that tree with strictly smaller value) is the number of increasing subsequences of multiples-of-d ending here; add
/**
 * @param {number[]} nums
 * @return {number}
 */
var totalBeauty = function (nums) {
  const MOD = 1000000007;
  let maxVal = 0;
  for (const v of nums) if (v > maxVal) maxVal = v;

  // smallest prime factor sieve + Euler totient
  const spf = new Int32Array(maxVal + 1);
  const phi = new Int32Array(maxVal + 1);
  phi[1] = 1;
  for (let i = 2; i <= maxVal; i++) {
    if (spf[i] === 0) {
      for (let j = i; j <= maxVal; j += i) if (spf[j] === 0) spf[j] = i;
    }
  }
  for (let i = 2; i <= maxVal; i++) {
    const p = spf[i], m = (i / p) | 0;
    phi[i] = (m % p === 0) ? phi[m] * p : phi[m] * (p - 1);
  }

  const fen = new Array(maxVal + 1);
  const G = new Float64Array(maxVal + 1); // accumulated counts (mod MOD) per divisor

  const divisors = [];
  for (const v of nums) {
    // factorize v, then generate all divisors
    divisors.length = 0;
    divisors.push(1);
    let x = v;
    while (x > 1) {
      const p = spf[x];
      let cnt = 0;
      while (x % p === 0) { x = (x / p) | 0; cnt++; }
      const len = divisors.length;
      let pk = 1;
      for (let e = 1; e <= cnt; e++) {
        pk *= p;
        for (let k = 0; k < len; k++) divisors.push(divisors[k] * pk);
      }
    }
    for (const d of divisors) {
      const size = ((maxVal / d) | 0) + 1;
      let tree = fen[d];
      if (tree === undefined) { tree = new Int32Array(size); fen[d] = tree; }
      const pos = (v / d) | 0;
      let s = 0;
      for (let i = pos - 1; i > 0; i -= i & -i) { s += tree[i]; if (s >= MOD) s -= MOD; }
      const ways = (1 + s) % MOD;
      G[d] = (G[d] + ways) % MOD;
      for (let i = pos; i < size; i += i & -i) { tree[i] = (tree[i] + ways) % MOD; }
    }
  }

  let ans = 0;
  for (let d = 1; d <= maxVal; d++) {
    if (G[d] !== 0) ans = (ans + phi[d] * G[d]) % MOD;
  }
  return ans;
};
