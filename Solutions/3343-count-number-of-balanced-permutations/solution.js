// O = n - E odd-index slots so that each side sums to S/2 (S = total digit sum; if S is odd the
// the product of inverse factorials (1/e_d! * 1/o_d!) indexed by (even slots used, even sum), then
// multiply by E! * O!. O(10 * E * (S/2) * maxCount) with modular factorials. Mod 1e9+7
/**
 * @param {string} num
 * @return {number}
 */
var countBalancedPermutations = function (num) {
  const MOD = 1000000007n;
  const cnt = new Array(10).fill(0);
  let S = 0;
  for (let i = 0; i < num.length; i++) { const d = num.charCodeAt(i) - 48; cnt[d]++; S += d; }
  const n = num.length;
  if (S % 2 === 1) return 0;
  const target = S / 2;
  const E = Math.ceil(n / 2);
  const O = n - E;

  const N = n + 1;
  const fact = new Array(N), inv = new Array(N);
  fact[0] = 1n;
  for (let i = 1; i < N; i++) fact[i] = fact[i - 1] * BigInt(i) % MOD;
  const pw = (a, e) => { a %= MOD; if (a < 0n) a += MOD; let r = 1n; while (e > 0n) { if (e & 1n) r = r * a % MOD; a = a * a % MOD; e >>= 1n; } return r; };
  inv[N - 1] = pw(fact[N - 1], MOD - 2n);
  for (let i = N - 1; i > 0; i--) inv[i - 1] = inv[i] * BigInt(i) % MOD;

  // dp[j][s] = sum of products of inverse factorials, j = even slots used, s = even sum
  let dp = Array.from({ length: E + 1 }, () => new Array(target + 1).fill(0n));
  dp[0][0] = 1n;
  for (let d = 0; d < 10; d++) {
    const c = cnt[d];
    if (c === 0) continue;
    const ndp = Array.from({ length: E + 1 }, () => new Array(target + 1).fill(0n));
    for (let j = 0; j <= E; j++) {
      for (let s = 0; s <= target; s++) {
        const cur = dp[j][s];
        if (cur === 0n) continue;
        for (let x = 0; x <= c; x++) {
          const nj = j + x; if (nj > E) break;
          const ns = s + d * x; if (ns > target) break;
          ndp[nj][ns] = (ndp[nj][ns] + cur * inv[x] % MOD * inv[c - x]) % MOD;
        }
      }
    }
    dp = ndp;
  }
  const ans = fact[E] * fact[O] % MOD * dp[E][target] % MOD;
  return Number(ans);
};
