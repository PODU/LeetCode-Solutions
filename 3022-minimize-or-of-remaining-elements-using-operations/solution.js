// greedy over bits high->low. `mask` = bits we've committed to keep ZERO in the
// s-1 ops, so ops = n - groups. Feasible iff n-groups <= k. If feasible keep b
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minOrAfterOperations = function (nums, k) {
  const n = nums.length;
  const feasible = (test) => {
    let groups = 0, cur = -1;
    for (const v of nums) {
      cur &= v;
      if ((cur & test) === 0) { groups++; cur = -1; }
    }
    return (n - groups) <= k;
  };
  let mask = 0;
  for (let b = 29; b >= 0; b--) {
    const test = mask | (1 << b);
    if (feasible(test)) mask = test;
  }
  return ((1 << 30) - 1) ^ mask;
};
