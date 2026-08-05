// one transformation maps letter c to the nums[c] letters c+1..c+nums[c] (mod 26). Build the
// 26x26 transition matrix M where M[c][d] counts how many of those land on d, raise it to the
// O(26^3 log t)
/**
 * @param {string} s
 * @param {number} t
 * @param {number[]} nums
 * @return {number}
 */
var lengthAfterTransformations = function (s, t, nums) {
  const MOD = 1000000007n;
  const N = 26;
  const mul = (A, B) => {
    const C = new Array(N);
    for (let i = 0; i < N; i++) {
      const Ci = new BigInt64Array(N);
      const Ai = A[i];
      for (let k = 0; k < N; k++) {
        const a = Ai[k];
        if (a === 0n) continue;
        const Bk = B[k];
        for (let j = 0; j < N; j++) Ci[j] = (Ci[j] + a * Bk[j]) % MOD;
      }
      C[i] = Ci;
    }
    return C;
  };
  // build M
  let M = new Array(N);
  for (let c = 0; c < N; c++) {
    const row = new BigInt64Array(N);
    for (let j = 1; j <= nums[c]; j++) row[(c + j) % N] = (row[(c + j) % N] + 1n) % MOD;
    M[c] = row;
  }
  // identity
  let R = new Array(N);
  for (let i = 0; i < N; i++) { const r = new BigInt64Array(N); r[i] = 1n; R[i] = r; }
  let e = t;
  while (e > 0) {
    if (e & 1) R = mul(R, M);
    M = mul(M, M);
    e = Math.floor(e / 2);
  }
  // vector of counts * R
  const cnt = new BigInt64Array(N);
  for (let i = 0; i < s.length; i++) cnt[s.charCodeAt(i) - 97]++;
  let ans = 0n;
  for (let c = 0; c < N; c++) {
    if (cnt[c] === 0n) continue;
    const cv = cnt[c] % MOD;
    const Rc = R[c];
    for (let j = 0; j < N; j++) ans = (ans + cv * Rc[j]) % MOD;
  }
  return Number(ans);
};
