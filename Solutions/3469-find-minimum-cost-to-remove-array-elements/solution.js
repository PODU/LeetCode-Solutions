// operations always act on the first three elements: remove two (cost = max of them), keep one at the
// front. Model state as (i, j): j is the index of the element currently carried at the front and
// nums[i..] are still pending. From {carried j, nums[i], nums[i+1]} pick which one to keep; recurse on
/**
 * @param {number[]} nums
 * @return {number}
 */
var minCost = function (nums) {
  const n = nums.length;
  if (n <= 2) { let mx = 0; for (const x of nums) if (x > mx) mx = x; return mx; }
  const memo = new Map();
  const dp = (i, j) => {
    const rem = 1 + (n - i);
    if (rem <= 2) { let mx = nums[j]; for (let t = i; t < n; t++) if (nums[t] > mx) mx = nums[t]; return mx; }
    const key = i * (n + 2) + j;
    if (memo.has(key)) return memo.get(key);
    const a = nums[j], b = nums[i], c = nums[i + 1];
    const r = Math.min(
      Math.max(b, c) + dp(i + 2, j),
      Math.max(a, c) + dp(i + 2, i),
      Math.max(a, b) + dp(i + 2, i + 1)
    );
    memo.set(key, r);
    return r;
  };
  return Math.min(
    Math.max(nums[1], nums[2]) + dp(3, 0),
    Math.max(nums[0], nums[2]) + dp(3, 1),
    Math.max(nums[0], nums[1]) + dp(3, 2)
  );
};
