// sliding window; shrink from the left whenever a character's count exceeds 2
/**
 * @param {string} s
 * @return {number}
 */
var maximumLengthSubstring = function (s) {
  const cnt = new Array(26).fill(0);
  let l = 0, best = 0;
  for (let r = 0; r < s.length; r++) {
    const c = s.charCodeAt(r) - 97;
    cnt[c]++;
    while (cnt[c] > 2) { cnt[s.charCodeAt(l) - 97]--; l++; }
    if (r - l + 1 > best) best = r - l + 1;
  }
  return best;
};
