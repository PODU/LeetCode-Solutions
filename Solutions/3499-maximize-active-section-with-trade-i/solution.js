// surrounded by 1s. Emptying a 1-block merges its two neighbouring 0-blocks with it into one 0-region
// bounded by 1s, which can be filled entirely: net gain = (left 0-block) + (right 0-block). Maximize
// that over every internal 1-block. Answer = (#ones in s) + best gain
/**
 * @param {string} s
 * @return {number}
 */
var maxActiveSectionsAfterTrade = function (s) {
  const t = '1' + s + '1', n = t.length;
  let ones = 0;
  for (let i = 0; i < s.length; i++) if (s[i] === '1') ones++;
  const runs = [];
  let i = 0;
  while (i < n) { let j = i; while (j < n && t[j] === t[i]) j++; runs.push([t[i], j - i]); i = j; }
  let maxGain = 0;
  for (let r = 1; r + 1 < runs.length; r++) {
    if (runs[r][0] === '1') maxGain = Math.max(maxGain, runs[r - 1][1] + runs[r + 1][1]);
  }
  return ones + maxGain;
};
