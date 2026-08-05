/**
 * @param {string} s
 * @return {string}
 */
var reorganizeString = function(s) {
  const n = s.length;
  const counts = new Map();
  for (const ch of s) {
    counts.set(ch, (counts.get(ch) || 0) + 1);
  }

  let maxCount = 0;
  for (const c of counts.values()) {
    if (c > maxCount) maxCount = c;
  }
  if (maxCount > (n + 1) >> 1) return "";

  const entries = [...counts.entries()].sort((a, b) => b[1] - a[1]);

  const result = new Array(n);
  let idx = 0;
  for (const [ch, cnt] of entries) {
    for (let i = 0; i < cnt; i++) {
      result[idx] = ch;
      idx += 2;
      if (idx >= n) idx = 1; // switch to odd indices once evens are filled
    }
  }

  return result.join("");
};
