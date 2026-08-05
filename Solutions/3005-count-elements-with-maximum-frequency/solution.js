/**
 * @param {number[]} nums
 * @return {number}
 */
var maxFrequencyElements = function (nums) {
  const m = new Map();
  let mx = 0;
  for (const v of nums) { const c = (m.get(v) || 0) + 1; m.set(v, c); if (c > mx) mx = c; }
  let s = 0;
  for (const c of m.values()) if (c === mx) s += c;
  return s;
};
