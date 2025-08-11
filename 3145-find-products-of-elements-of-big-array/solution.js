// big_nums concatenates the "powerful arrays" (ascending powers of two summing to
// product over a range is 2^(sum of exponents in that range). Let f(k) = sum of
// exponents of the first k elements. For a value x, countBits(x) and sumExp(x)
// (over 1..x) are computable bit by bit; binary search the largest x fully fitting
// x+1. Answer per query = 2^(f(to+1)-f(from)) mod. BigInt throughout
/**
 * @param {number[][]} queries
 * @return {number[]}
 */
var findProductsOfElements = function (queries) {
  const cntBit = (x, b) => {
    const p = 1n << BigInt(b), full = ((x + 1n) / (p << 1n)) * p;
    let rem = (x + 1n) % (p << 1n) - p;
    if (rem < 0n) rem = 0n;
    return full + rem;
  };
  const countBits = (x) => { let s = 0n; for (let b = 0; b < 60; b++) s += cntBit(x, BigInt(b)); return s; };
  const sumExp = (x) => { let s = 0n; for (let b = 0; b < 60; b++) s += cntBit(x, BigInt(b)) * BigInt(b); return s; };
  // f(k): sum of exponents of first k elements of big_nums
  const f = (k) => {
    if (k <= 0n) return 0n;
    // largest x with countBits(x) <= k
    let lo = 0n, hi = 1n << 50n;
    while (lo < hi) { const mid = (lo + hi + 1n) >> 1n; if (countBits(mid) <= k) lo = mid; else hi = mid - 1n; }
    const x = lo;
    let res = sumExp(x);
    let rem = k - countBits(x);
    const y = x + 1n;
    for (let b = 0; b < 60 && rem > 0n; b++) {
      if ((y >> BigInt(b)) & 1n) { res += BigInt(b); rem--; }
    }
    return res;
  };
  const modpow = (e, mod) => {
    let base = 2n % mod, r = 1n % mod, ee = e;
    while (ee > 0n) { if (ee & 1n) r = (r * base) % mod; base = (base * base) % mod; ee >>= 1n; }
    return r;
  };
  return queries.map(([from, to, mod]) => {
    const e = f(BigInt(to) + 1n) - f(BigInt(from));
    return Number(modpow(e, BigInt(mod)));
  });
};
