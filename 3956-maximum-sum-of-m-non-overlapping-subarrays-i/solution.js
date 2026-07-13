// dp[j][i] = best with j subarrays in prefix i; ending a subarray at i takes
// max over t in [i-r, i-l] of dp[j-1][t] - pref[t], a sliding-window max via
// monotonic deque. O(n * m)
/**
 * @param {number[]} nums
 * @param {number} m
 * @param {number} l
 * @param {number} r
 * @return {number}
 */
var maximumSum = function (nums, m, l, r) {
  const n = nums.length;
  const NEG = -Infinity;
  const pref = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) pref[i + 1] = pref[i] + nums[i];
  const mEff = Math.min(m, Math.floor(n / l));
  let prev = new Float64Array(n + 1); // dp[0][*] = 0
  let ans = NEG;
  const dq = new Int32Array(n + 1);
  for (let j = 1; j <= mEff; j++) {
    const cur = new Float64Array(n + 1).fill(NEG);
    let head = 0, tail = 0; // deque of t indices, decreasing key prev[t]-pref[t]
    for (let i = 1; i <= n; i++) {
      const t = i - l;
      if (t >= 0 && prev[t] > NEG) {
        const key = prev[t] - pref[t];
        while (tail > head && prev[dq[tail - 1]] - pref[dq[tail - 1]] <= key) tail--;
        dq[tail++] = t;
      }
      while (tail > head && dq[head] < i - r) head++;
      let best = cur[i - 1];
      if (tail > head) {
        const cand = prev[dq[head]] - pref[dq[head]] + pref[i];
        if (cand > best) best = cand;
      }
      cur[i] = best;
    }
    if (cur[n] > ans) ans = cur[n];
    prev = cur;
  }
  return ans;
};
