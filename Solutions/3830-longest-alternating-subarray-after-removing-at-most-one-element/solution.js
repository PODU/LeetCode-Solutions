// start[j+1] when the bridge comparison alternates with both sides. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var longestAlternating = function (nums) {
  const n = nums.length;
  const sgn = x => (x > 0) - (x < 0);
  const cmp = new Int8Array(n); // cmp[i] = sign(nums[i] - nums[i-1]), i >= 1
  for (let i = 1; i < n; i++) cmp[i] = sgn(nums[i] - nums[i - 1]);
  const end = new Int32Array(n), start = new Int32Array(n);
  end[0] = 1;
  for (let i = 1; i < n; i++) {
    if (cmp[i] === 0) end[i] = 1;
    else if (i >= 2 && cmp[i - 1] !== 0 && cmp[i] === -cmp[i - 1] && end[i - 1] >= 2) end[i] = end[i - 1] + 1;
    else end[i] = 2;
  }
  start[n - 1] = 1;
  for (let i = n - 2; i >= 0; i--) {
    if (cmp[i + 1] === 0) start[i] = 1;
    else if (i + 2 < n && cmp[i + 2] !== 0 && cmp[i + 2] === -cmp[i + 1] && start[i + 1] >= 2) start[i] = start[i + 1] + 1;
    else start[i] = 2;
  }
  let ans = 0;
  for (let i = 0; i < n; i++) ans = Math.max(ans, end[i]);
  for (let j = 1; j + 1 < n; j++) {
    const bridge = sgn(nums[j + 1] - nums[j - 1]);
    if (bridge === 0) continue;
    let L = 1;
    if (end[j - 1] === 1 || (cmp[j - 1] !== 0 && bridge === -cmp[j - 1] && end[j - 1] >= 2)) L = end[j - 1];
    let R = 1;
    if (start[j + 1] === 1 || (j + 2 < n && cmp[j + 2] !== 0 && cmp[j + 2] === -bridge && start[j + 1] >= 2)) R = start[j + 1];
    ans = Math.max(ans, L + R);
  }
  return ans;
};
