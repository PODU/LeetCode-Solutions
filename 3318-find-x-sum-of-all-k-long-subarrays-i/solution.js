// ranked by (frequency, then value), and sum freq*value. O(n * k log k)
/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} x
 * @return {number[]}
 */
var findXSum = function (nums, k, x) {
  const n = nums.length;
  const res = [];
  for (let i = 0; i + k <= n; i++) {
    const freq = new Map();
    for (let j = i; j < i + k; j++) freq.set(nums[j], (freq.get(nums[j]) || 0) + 1);
    const arr = [...freq.entries()]; // [value, count]
    arr.sort((a, b) => b[1] - a[1] || b[0] - a[0]);
    let sum = 0;
    for (let t = 0; t < Math.min(x, arr.length); t++) sum += arr[t][0] * arr[t][1];
    res.push(sum);
  }
  return res;
};
