/**
 * @param {string} s
 * @return {number}
 */
var numDecodings = function(s) {
  const MOD = 1000000007n;
  const n = s.length;
  if (n === 0) return 0;

  const single = (c) => {
    if (c === '*') return 9n;
    if (c === '0') return 0n;
    return 1n;
  };

  const pair = (a, b) => {
    if (a === '*' && b === '*') return 15n;      // 11-19, 21-26
    if (a === '*') {
      // first='2' valid only when b <= 6 ("20".."26")
      return b <= '6' ? 2n : 1n;
    }
    if (b === '*') {
      if (a === '1') return 9n;                   // 11-19
      if (a === '2') return 6n;                   // 20-26
      return 0n;
    }
    const val = (a.charCodeAt(0) - 48) * 10 + (b.charCodeAt(0) - 48);
    return val >= 10 && val <= 26 ? 1n : 0n;
  };

  // prev2 = ways up to i-2, prev1 = ways up to i-1
  let prev2 = 1n;
  let prev1 = single(s[0]);

  for (let i = 1; i < n; i++) {
    let cur = (single(s[i]) * prev1) % MOD;
    cur = (cur + pair(s[i - 1], s[i]) * prev2) % MOD;
    prev2 = prev1;
    prev1 = cur;
  }

  return Number(prev1 % MOD);
};
