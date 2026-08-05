/**
 * @param {number[]} nums
 * @return {number}
 */
var rob = function(nums) {
  const n = nums.length;
  if (n === 0) return 0;
  if (n === 1) return nums[0];

  const robLinear = (lo, hi) => {
    let prev = 0; // best up to i-2
    let curr = 0; // best up to i-1
    for (let i = lo; i <= hi; i++) {
      const take = prev + nums[i];
      const next = take > curr ? take : curr;
      prev = curr;
      curr = next;
    }
    return curr;
  };

  const a = robLinear(0, n - 2);
  const b = robLinear(1, n - 1);
  return a > b ? a : b;
};
