// the answer is the distance between the first and last prime-valued indices. O(n*sqrt(V))
/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumPrimeDifference = function (nums) {
  const isP = (x) => { if (x < 2) return false; for (let d = 2; d * d <= x; d++) if (x % d === 0) return false; return true; };
  let first = -1, last = -1;
  for (let i = 0; i < nums.length; i++) if (isP(nums[i])) { if (first < 0) first = i; last = i; }
  return last - first;
};
