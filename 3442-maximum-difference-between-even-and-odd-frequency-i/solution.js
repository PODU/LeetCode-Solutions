// count each letter. Answer = (largest odd frequency) - (smallest positive even frequency)
/**
 * @param {string} s
 * @return {number}
 */
var maxDifference = function (s) {
  const f = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) f[s.charCodeAt(i) - 97]++;
  let maxOdd = -Infinity, minEven = Infinity;
  for (const v of f) {
    if (v > 0) { if (v & 1) maxOdd = Math.max(maxOdd, v); else minEven = Math.min(minEven, v); }
  }
  return maxOdd - minEven;
};
