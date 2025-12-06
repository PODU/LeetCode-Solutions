// manhattan distance = max over the 4 sign choices of (sx*x + sy*y). For a fixed sign choice each
// original move contributes +1 or -1 to that signed metric; flipping a character can turn a -1 into
// far). Track the max over all prefixes and all 4 sign choices. O(4n)
/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var maxDistance = function (s, k) {
  let ans = 0;
  const dirs = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
  for (const [sx, sy] of dirs) {
    let sum = 0, neg = 0;
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      let c;
      if (ch === 'N') c = sy; else if (ch === 'S') c = -sy; else if (ch === 'E') c = sx; else c = -sx;
      sum += c; if (c < 0) neg++;
      const val = sum + 2 * Math.min(k, neg);
      if (val > ans) ans = val;
    }
  }
  return ans;
};
