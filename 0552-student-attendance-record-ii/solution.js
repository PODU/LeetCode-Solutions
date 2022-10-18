/**
 * @param {number} n
 * @return {number}
 */
var checkRecord = function (n) {
  const MOD = 1000000007n;
  // dp[absentCount][trailingL] : absentCount in {0,1}, trailingL in {0,1,2}
  let dp = [
    [1n, 0n, 0n],
    [0n, 0n, 0n],
  ];

  for (let step = 0; step < n; step++) {
    const next = [
      [0n, 0n, 0n],
      [0n, 0n, 0n],
    ];
    for (let a = 0; a < 2; a++) {
      for (let l = 0; l < 3; l++) {
        const cur = dp[a][l];
        if (cur === 0n) continue;
        // add 'P': reset trailing L
        next[a][0] = (next[a][0] + cur) % MOD;
        // add 'A': increment absent (only if a < 1), reset trailing L
        if (a < 1) next[a + 1][0] = (next[a + 1][0] + cur) % MOD;
        // add 'L': increment trailing L (only if l < 2)
        if (l < 2) next[a][l + 1] = (next[a][l + 1] + cur) % MOD;
      }
    }
    dp = next;
  }

  let total = 0n;
  for (let a = 0; a < 2; a++) {
    for (let l = 0; l < 3; l++) {
      total = (total + dp[a][l]) % MOD;
    }
  }
  return Number(total);
};
