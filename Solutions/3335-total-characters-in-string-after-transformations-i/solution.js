/**
 * @param {string} s
 * @param {number} t
 * @return {number}
 */
var lengthAfterTransformations = function (s, t) {
  const MOD = 1000000007;
  const cnt = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) cnt[s.charCodeAt(i) - 97]++;
  for (let step = 0; step < t; step++) {
    const nc = new Array(26).fill(0);
    for (let c = 0; c < 25; c++) nc[c + 1] = cnt[c];
    nc[0] = (nc[0] + cnt[25]) % MOD;
    nc[1] = (nc[1] + cnt[25]) % MOD;
    for (let c = 0; c < 26; c++) if (nc[c] >= MOD) nc[c] -= MOD;
    for (let c = 0; c < 26; c++) cnt[c] = nc[c];
  }
  let ans = 0;
  for (const v of cnt) ans = (ans + v) % MOD;
  return ans;
};
