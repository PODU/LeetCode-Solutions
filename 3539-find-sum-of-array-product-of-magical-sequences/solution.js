// multinomial m!/prod(c_i!) times prod(nums[i]^c_i). Factor m!/prod(c_i!) = m! * prod(1/c_i!), so we
// answer counts states with t==m and total set bits == k. O(n * m^2 * k) with an exact modular multiply
/**
 * @param {number} m
 * @param {number} k
 * @param {number[]} nums
 * @return {number}
 */
var magicalSum = function (m, k, nums) {
  const MOD = 1000000007;
  const n = nums.length;
  // exact (a*b)%MOD with a,b < MOD (~1e9); split a into 15-bit halves to stay under 2^53
  const mmul = (a, b) => {
    const ah = Math.floor(a / 32768), al = a % 32768;
    return ((ah * b % MOD) * 32768 + al * b) % MOD;
  };
  const mpow = (a, e) => { let r = 1; a %= MOD; while (e > 0) { if (e & 1) r = mmul(r, a); a = mmul(a, a); e >>= 1; } return r; };
  const fact = new Array(m + 1), invf = new Array(m + 1);
  fact[0] = 1;
  for (let i = 1; i <= m; i++) fact[i] = mmul(fact[i - 1], i);
  invf[m] = mpow(fact[m], MOD - 2);
  for (let i = m; i > 0; i--) invf[i - 1] = mmul(invf[i], i);

  const T = m + 1, C = m + 1, K = k + 1, CK = C * K;
  const idx = (t, carry, j) => (t * C + carry) * K + j;
  let cur = new Float64Array(T * C * K);
  cur[idx(0, 0, 0)] = 1;

  const pw = new Array(m + 1);
  for (let i = 0; i < n; i++) {
    const vmod = nums[i] % MOD;
    let pc = 1;
    for (let c = 0; c <= m; c++) { pw[c] = mmul(pc, invf[c]); pc = mmul(pc, vmod); }
    const next = new Float64Array(T * C * K);
    for (let t = 0; t <= m; t++) {
      for (let carry = 0; carry <= m; carry++) {
        for (let j = 0; j <= k; j++) {
          const v = cur[idx(t, carry, j)];
          if (v === 0) continue;
          const maxc = m - t;
          for (let c = 0; c <= maxc; c++) {
            const s = c + carry;
            const nj = j + (s & 1);
            if (nj > k) continue;
            const nc = s >> 1;
            const ni = idx(t + c, nc, nj);
            next[ni] = (next[ni] + mmul(v, pw[c])) % MOD;
          }
        }
      }
    }
    cur = next;
  }

  const popcount = (x) => { let c = 0; while (x) { c += x & 1; x >>= 1; } return c; };
  let ans = 0;
  for (let carry = 0; carry <= m; carry++) {
    const pcnt = popcount(carry);
    if (pcnt > k) continue;
    for (let j = 0; j + pcnt <= k; j++) {
      if (j + pcnt !== k) continue;
      ans = (ans + cur[idx(m, carry, j)]) % MOD;
    }
  }
  return mmul(ans, fact[m]);
};
