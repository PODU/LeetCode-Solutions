// each query [l, r] lets us decrement any subset of [l, r] by 1, so index i can be decremented up
// to coverage[i] times (the number of queries covering i). A zero array is reachable iff
/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {boolean}
 */
var isZeroArray = function (nums, queries) {
  const n = nums.length;
  const diff = new Int32Array(n + 1);
  for (const [l, r] of queries) { diff[l]++; diff[r + 1]--; }
  let cov = 0;
  for (let i = 0; i < n; i++) {
    cov += diff[i];
    if (nums[i] > cov) return false;
  }
  return true;
};
