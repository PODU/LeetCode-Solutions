// per character, collect maximal run lengths L1 >= L2 >= L3. Best length =
/**
 * @param {string} s
 * @return {number}
 */
var maximumLength = function (s) {
  const runs = Array.from({ length: 26 }, () => [0, 0, 0]); // top-3 run lengths
  let i = 0;
  while (i < s.length) {
    let j = i;
    while (j < s.length && s[j] === s[i]) j++;
    const len = j - i;
    const t = runs[s.charCodeAt(i) - 97];
    if (len > t[0]) { t[2] = t[1]; t[1] = t[0]; t[0] = len; }
    else if (len > t[1]) { t[2] = t[1]; t[1] = len; }
    else if (len > t[2]) t[2] = len;
    i = j;
  }
  let best = 0;
  for (const [a, b, c] of runs) {
    best = Math.max(best, a - 2, Math.min(a - 1, b), c);
  }
  return best > 0 ? best : -1;
};
