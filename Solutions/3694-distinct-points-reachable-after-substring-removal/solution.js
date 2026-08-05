// moves are additive, so the final point after removing window [i, i+k-1] is (total displacement) minus (that
// displacements. Slide a length-k window over the prefix-sum displacement and count distinct (dx, dy). O(n)
/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var distinctPoints = function (s, k) {
  const n = s.length;
  // running displacement of the current window
  let dx = 0, dy = 0;
  const step = (ch, sgn) => {
    if (ch === 'U') dy += sgn; else if (ch === 'D') dy -= sgn;
    else if (ch === 'R') dx += sgn; else dx -= sgn; // 'L'
  };
  for (let i = 0; i < k; i++) step(s[i], 1);
  const seen = new Set();
  seen.add(dx * 400001 + dy);
  for (let i = k; i < n; i++) {
    step(s[i], 1); // add new right char
    step(s[i - k], -1); // remove leftmost char of previous window
    seen.add(dx * 400001 + dy);
  }
  return seen.size;
};
