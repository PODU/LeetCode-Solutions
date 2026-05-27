/**
 * @param {number[]} nums
 * @return {number}
 */
var firstUniqueFreq = function (nums) {
  const freq = new Map();
  for (const v of nums) freq.set(v, (freq.get(v) || 0) + 1);
  const perFreq = new Map();
  for (const c of freq.values()) perFreq.set(c, (perFreq.get(c) || 0) + 1);
  for (const v of nums) {
    if (perFreq.get(freq.get(v)) === 1) return v;
  }
  return -1;
};
