// DP over rounds tracking (Bob's last move, score difference Bob-Alice). Encode moves
// F=0, W=1, E=2; b beats a for (b,a) in {(0,2),(1,0),(2,1)}. Each round Bob picks a move
// different from his previous one, adding +1/-1/0 to the difference. Count sequences whose
// final difference is > 0. Offset the difference by n. O(n * 3 * n)
/**
 * @param {string} s
 * @return {number}
 */
var countWinningSequences = function (s) {
  const MOD = 1000000007;
  const n = s.length;
  const code = (ch) => ch === 'F' ? 0 : ch === 'W' ? 1 : 2;
  const a = new Int8Array(n);
  for (let i = 0; i < n; i++) a[i] = code(s[i]);
  const contrib = (av, b) => {
    if (av === b) return 0;
    // b beats av?
    if ((b === 0 && av === 2) || (b === 1 && av === 0) || (b === 2 && av === 1)) return 1;
    return -1;
  };
  const W = 2 * n + 1; // diff offset by n
  // dp[b][d]
  let dp = [new Float64Array(W), new Float64Array(W), new Float64Array(W)];
  for (let b = 0; b < 3; b++) {
    const c = contrib(a[0], b);
    dp[b][n + c] += 1;
  }
  for (let i = 1; i < n; i++) {
    const nd = [new Float64Array(W), new Float64Array(W), new Float64Array(W)];
    for (let pb = 0; pb < 3; pb++) {
      const row = dp[pb];
      for (let d = 0; d < W; d++) {
        const v = row[d];
        if (v === 0) continue;
        for (let b = 0; b < 3; b++) {
          if (b === pb) continue;
          const c = contrib(a[i], b);
          const ndd = d + c;
          const t = nd[b][ndd] + v;
          nd[b][ndd] = t >= MOD ? t - MOD : t;
        }
      }
    }
    dp = nd;
  }
  let ans = 0;
  for (let b = 0; b < 3; b++) {
    for (let d = n + 1; d < W; d++) { // diff > 0
      ans = (ans + dp[b][d]) % MOD;
    }
  }
  return ans;
};
