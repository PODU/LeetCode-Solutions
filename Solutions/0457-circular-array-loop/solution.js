/**
 * @param {number[]} nums
 * @return {boolean}
 */
// for each start index, run Floyd's fast/slow pointer detection
var circularArrayLoop = function(nums) {
  const n = nums.length;

  const next = function(i) {
    return ((i + nums[i]) % n + n) % n;
  };

  for (let start = 0; start < n; start++) {
    if (nums[start] === 0) continue;

    let slow = start;
    let fast = start;

    // advance while every step keeps the same direction as the start
    while (true) {
      const nSlow = next(slow);
      if (nums[nSlow] * nums[start] <= 0) break; // direction change -> dead
      const nFast1 = next(fast);
      if (nums[nFast1] * nums[start] <= 0) break;
      const nFast2 = next(nFast1);
      if (nums[nFast2] * nums[start] <= 0) break;

      slow = nSlow;
      fast = nFast2;

      if (slow === fast) {
        if (slow !== next(slow)) return true; // cycle length > 1
        break; // single-element loop -> invalid
      }
    }

    let j = start;
    const sign = nums[start];
    while (nums[j] * sign > 0) {
      const nj = next(j);
      nums[j] = 0;
      j = nj;
    }
  }

  return false;
};
