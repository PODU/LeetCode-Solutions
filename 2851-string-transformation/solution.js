// each op is a right rotation by l in [1,n-1]. Count valid rotation amounts D that
// step sequences summing to a nonzero target is b_k = ((n-1)^k-(-1)^k)/n; to 0 is
/**
 * @param {string} s
 * @param {string} t
 * @param {number} k
 * @return {number}
 */
var numberOfWays = function (s, t, k) {
  const MOD = 1000000007n;
  const n = s.length;
  const text = s + s, pat = t;
  const lps = new Array(n).fill(0);
  for (let i = 1, len = 0; i < n;) {
    if (pat[i] === pat[len]) lps[i++] = ++len;
    else if (len) len = lps[len - 1];
    else lps[i++] = 0;
  }
  let cnt0 = 0, cntNon = 0;
  for (let i = 0, j = 0; i < 2 * n; i++) {
    while (j > 0 && text[i] !== pat[j]) j = lps[j - 1];
    if (text[i] === pat[j]) j++;
    if (j === n) {
      const p = i - n + 1;
      if (p >= 0 && p < n) {
        const D = (n - p) % n;
        if (D === 0) cnt0++; else cntNon++;
      }
      j = lps[j - 1];
    }
  }
  const N1 = BigInt(n - 1);
  const modpow = (b, e) => { b %= MOD; if (b < 0n) b += MOD; let r = 1n; while (e > 0n) { if (e & 1n) r = r * b % MOD; b = b * b % MOD; e >>= 1n; } return r; };
  const K = BigInt(k);
  const invN = modpow(BigInt(n), MOD - 2n);
  const pk = modpow(N1, K);
  const signK = k % 2 === 0 ? 1n : MOD - 1n;
  const bk = (((pk - signK) % MOD + MOD) % MOD) * invN % MOD;
  const ak = ((pk - (N1 % MOD) * bk % MOD) % MOD + MOD) % MOD;
  const ans = (BigInt(cnt0) * ak + BigInt(cntNon) * bk) % MOD;
  return Number(ans);
};
