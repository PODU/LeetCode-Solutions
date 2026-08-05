// 13 letter pairs + 5 digit pairs; sum |freq(c) - freq(mirror)|. O(n)
/**
 * @param {string} s
 * @return {number}
 */
var mirrorFrequency = function (s) {
  const fl = new Int32Array(26), fd = new Int32Array(10);
  for (const ch of s) {
    const c = ch.charCodeAt(0);
    if (c >= 97) fl[c - 97]++;
    else fd[c - 48]++;
  }
  let ans = 0;
  for (let c = 0; c < 13; c++) ans += Math.abs(fl[c] - fl[25 - c]);
  for (let d = 0; d < 5; d++) ans += Math.abs(fd[d] - fd[9 - d]);
  return ans;
};
