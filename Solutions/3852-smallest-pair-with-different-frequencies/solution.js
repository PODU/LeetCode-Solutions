// frequencies per value; scan sorted distinct values for the first pair with
// differing frequencies. O(v^2)
/**
 * @param {number[]} nums
 * @return {number[]}
 */
var minDistinctFreqPair = function (nums) {
  const freq = new Map();
  for (const v of nums) freq.set(v, (freq.get(v) || 0) + 1);
  const vals = [...freq.keys()].sort((a, b) => a - b);
  for (let i = 0; i < vals.length; i++) {
    for (let j = i + 1; j < vals.length; j++) {
      if (freq.get(vals[i]) !== freq.get(vals[j])) return [vals[i], vals[j]];
    }
  }
  return [-1, -1];
};
