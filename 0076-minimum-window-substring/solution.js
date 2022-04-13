/**
 * @param {string} s
 * @param {string} t
 * @return {string}
 */
// sliding window over `s`
var minWindow = function(s, t) {
  if (s.length < t.length || t.length === 0) return "";

  const need = new Map();
  for (const ch of t) need.set(ch, (need.get(ch) || 0) + 1);

  const required = need.size;
  const window = new Map();
  let formed = 0;
  let left = 0;
  let bestLen = Infinity;
  let bestStart = 0;

  for (let right = 0; right < s.length; right++) {
    const c = s[right];
    if (need.has(c)) {
      const count = (window.get(c) || 0) + 1;
      window.set(c, count);
      if (count === need.get(c)) formed++;
    }

    while (formed === required) {
      if (right - left + 1 < bestLen) {
        bestLen = right - left + 1;
        bestStart = left;
      }
      const lc = s[left];
      if (need.has(lc)) {
        const count = window.get(lc) - 1;
        window.set(lc, count);
        if (count < need.get(lc)) formed--;
      }
      left++;
    }
  }

  return bestLen === Infinity ? "" : s.substr(bestStart, bestLen);
};
