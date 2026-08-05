// unique alternating set. Even interior: prefix takes even slots, suffix
// odd slots, one switch point - prefix/suffix sums. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var minIncrease = function (nums) {
  const n = nums.length;
  const m = n - 2;
  const cost = p => { // interior 0-based position p -> array index p+1
    const i = p + 1;
    const need = Math.max(nums[i - 1], nums[i + 1]) + 1 - nums[i];
    return need > 0 ? need : 0;
  };
  if (m % 2 === 1) {
    let tot = 0;
    for (let p = 0; p < m; p += 2) tot += cost(p);
    return tot;
  }
  const t = m / 2;
  const prefA = new Float64Array(t + 1);
  for (let j = 0; j < t; j++) prefA[j + 1] = prefA[j] + cost(2 * j);
  const sufB = new Float64Array(t + 1);
  for (let j = t - 1; j >= 0; j--) sufB[j] = sufB[j + 1] + cost(2 * j + 1);
  let best = Infinity;
  for (let sw = 0; sw <= t; sw++) best = Math.min(best, prefA[sw] + sufB[sw]);
  return best;
};
