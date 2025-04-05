// if the array ends all equal to v, the time is set by the largest circular gap
// between consecutive v-positions: that gap g fills in floor(g/2) seconds. Answer
/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumSeconds = function (nums) {
  const n = nums.length;
  const pos = new Map();
  for (let i = 0; i < n; i++) {
    if (!pos.has(nums[i])) pos.set(nums[i], []);
    pos.get(nums[i]).push(i);
  }
  let ans = Infinity;
  for (const arr of pos.values()) {
    let maxGap = arr[0] + n - arr[arr.length - 1]; // wrap-around gap
    for (let i = 1; i < arr.length; i++) maxGap = Math.max(maxGap, arr[i] - arr[i - 1]);
    ans = Math.min(ans, Math.floor(maxGap / 2));
  }
  return ans;
};
