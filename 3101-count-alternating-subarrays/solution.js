// track the length of the current maximal alternating run ending at i; each such
// run of length L contributes L subarrays ending at i. Sum. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var countAlternatingSubarrays = function (nums) {
  let total = 0, run = 0;
  for (let i = 0; i < nums.length; i++) {
    run = (i > 0 && nums[i] !== nums[i - 1]) ? run + 1 : 1;
    total += run;
  }
  return total;
};
