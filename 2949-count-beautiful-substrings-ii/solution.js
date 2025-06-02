// v == c forces even length 2v with condition v^2 % k == 0, i.e. v must be a
// multiple of g = prod p^ceil(e/2) over k's factorization; so length must be a
// multiple of L = 2g. Count prefix pairs with equal vowel-consonant balance and
/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var beautifulSubstrings = function (s, k) {
  let g = 1, kk = k;
  for (let p = 2; p * p <= kk; p++) {
    if (kk % p === 0) {
      let e = 0;
      while (kk % p === 0) { kk = Math.floor(kk / p); e++; }
      g *= Math.pow(p, Math.ceil(e / 2));
    }
  }
  if (kk > 1) g *= kk;
  const L = 2 * g;
  const isV = (c) => c === 'a' || c === 'e' || c === 'i' || c === 'o' || c === 'u';
  const n = s.length;
  const map = new Map();
  let bal = 0, count = 0;
  map.set(`0,0`, 1); // prefix index 0: balance 0, 0 mod L
  for (let i = 1; i <= n; i++) {
    bal += isV(s[i - 1]) ? 1 : -1;
    const key = `${bal},${i % L}`;
    const c = map.get(key) || 0;
    count += c;
    map.set(key, c + 1);
  }
  return count;
};
