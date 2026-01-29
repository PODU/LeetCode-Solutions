// n <= 12, so enumerate every subset. A valid partition needs the subset's product to equal target and
// its complement's product to also equal target (every element used exactly once, both parts non-empty)
// exact double range
/**
 * @param {number[]} nums
 * @param {number} target
 * @return {boolean}
 */
var checkEqualPartitions = function (nums, target) {
  const n = nums.length;
  const prod = (mask) => {
    let p = 1;
    for (let i = 0; i < n; i++) {
      if (mask & (1 << i)) { p *= nums[i]; if (p > target) return -1; }
    }
    return p;
  };
  const full = (1 << n) - 1;
  for (let mask = 1; mask < full; mask++) { // non-empty proper subset
    if (prod(mask) === target && prod(full ^ mask) === target) return true;
  }
  return false;
};
