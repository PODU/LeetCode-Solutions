// coherent strings: at most one 1, all 1s, or exactly "1 0...0 1"
/**
 * @param {string} s
 * @return {number}
 */
var minFlips = function (s) {
  const n = s.length;
  let ones = 0;
  for (const ch of s) if (ch === '1') ones++;
  const zeros = n - ones;
  let best = Math.min(Math.max(0, ones - 1), zeros);
  if (n >= 2) {
    let c = (s[0] !== '1' ? 1 : 0) + (s[n - 1] !== '1' ? 1 : 0);
    for (let i = 1; i < n - 1; i++) if (s[i] === '1') c++;
    best = Math.min(best, c);
  }
  return best;
};
