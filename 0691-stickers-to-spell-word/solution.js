/**
 * @param {string[]} stickers
 * @param {string} target
 * @return {number}
 */
var minStickers = function(stickers, target) {
  const n = target.length;
  const full = (1 << n) - 1;
  const A = 'a'.charCodeAt(0);

  // precompute each sticker's letter counts
  const stickerCounts = stickers.map(s => {
    const cnt = new Array(26).fill(0);
    for (let i = 0; i < s.length; i++) cnt[s.charCodeAt(i) - A]++;
    return cnt;
  });

  const dp = new Array(full + 1).fill(Infinity);
  dp[0] = 0;

  for (let mask = 0; mask <= full; mask++) {
    if (dp[mask] === Infinity) continue;
    for (const base of stickerCounts) {
      const cnt = base.slice();
      let newMask = mask;
      for (let i = 0; i < n; i++) {
        if (newMask & (1 << i)) continue; // already covered
        const c = target.charCodeAt(i) - A;
        if (cnt[c] > 0) {
          cnt[c]--;
          newMask |= (1 << i);
        }
      }
      if (dp[mask] + 1 < dp[newMask]) {
        dp[newMask] = dp[mask] + 1;
      }
    }
  }

  return dp[full] === Infinity ? -1 : dp[full];
};
