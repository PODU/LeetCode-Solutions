// dp[i] = max pieces for prefix i, last[i] = minimal final-segment sum achieving
// it. Transition: take the largest j with pre[j] + last[j] <= pre[i]. Keep a
// monotonic deque of candidates with strictly increasing threshold
// pre[j]+last[j] (later j dominates any earlier j with >= threshold), pop-front
// while satisfied. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var findMaximumLength = function (nums) {
  const n = nums.length;
  const pre = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + nums[i];
  const dp = new Int32Array(n + 1);
  const last = new Float64Array(n + 1);
  const q = new Int32Array(n + 1);
  let head = 0, tail = 0; // q[head..tail-1]
  q[tail++] = 0;
  let j = 0;
  for (let i = 1; i <= n; i++) {
    while (head < tail && pre[q[head]] + last[q[head]] <= pre[i]) j = q[head++];
    dp[i] = dp[j] + 1;
    last[i] = pre[i] - pre[j];
    const t = pre[i] + last[i];
    while (head < tail && pre[q[tail - 1]] + last[q[tail - 1]] >= t) tail--;
    q[tail++] = i;
  }
  return dp[n];
};
