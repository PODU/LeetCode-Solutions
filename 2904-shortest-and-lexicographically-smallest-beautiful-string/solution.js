/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var shortestBeautifulSubstring = function (s, k) {
  let best = '';
  let ones = 0, l = 0;
  for (let r = 0; r < s.length; r++) {
    if (s[r] === '1') ones++;
    while (ones > k || (l < r && s[l] === '0')) {
      if (s[l] === '1') ones--;
      l++;
    }
    if (ones === k) {
      const cand = s.substring(l, r + 1);
      if (best === '' || cand.length < best.length || (cand.length === best.length && cand < best)) best = cand;
    }
  }
  return best;
};
