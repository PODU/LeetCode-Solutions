// by starting that many length-k windows here; fails if residual < 0 or a window
// would overflow the end. O(n)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
var checkArray = function (nums, k) {
  const n = nums.length;
  const sub = new Array(n + 1).fill(0);
  let dec = 0;
  for (let i = 0; i < n; i++) {
    dec += sub[i];
    const cur = nums[i] - dec;
    if (cur < 0) return false;
    if (cur > 0) {
      if (i + k > n) return false;
      dec += cur;
      sub[i + k] -= cur;
    }
  }
  return true;
};
