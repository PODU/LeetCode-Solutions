/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maximumOr = function (nums, k) {
  const n = nums.length;
  const pre = new Array(n + 1).fill(0n);
  const suf = new Array(n + 1).fill(0n);
  for (let i = 0; i < n; i++) pre[i + 1] = pre[i] | BigInt(nums[i]);
  for (let i = n - 1; i >= 0; i--) suf[i] = suf[i + 1] | BigInt(nums[i]);
  const mult = 1n << BigInt(k);
  let ans = 0n;
  for (let i = 0; i < n; i++) {
    const cur = pre[i] | (BigInt(nums[i]) * mult) | suf[i + 1];
    if (cur > ans) ans = cur;
  }
  return Number(ans);
};
