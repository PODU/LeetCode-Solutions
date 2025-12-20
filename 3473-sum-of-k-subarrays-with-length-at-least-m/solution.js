// dp[i][j] = max( dp[i-1][j] (element i-1 unused), prefix[i] + max_{s<=i-m}(dp[s][j-1]-prefix[s]) )
// maintain that running max per j as i grows (add s=i-m). O(n*k)
/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} m
 * @return {number}
 */
var maxSum = function (nums, k, m) {
  const n = nums.length;
  const NEG = -Infinity;
  const prefix = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + nums[i];
  let prev = new Float64Array(n + 1); // dp[*][j-1]
  for (let i = 0; i <= n; i++) prev[i] = 0; // j = 0
  for (let j = 1; j <= k; j++) {
    const cur = new Float64Array(n + 1);
    cur[0] = NEG;
    let best = NEG; // max over s<=i-m of prev[s]-prefix[s]
    for (let i = 1; i <= n; i++) {
      if (i - m >= 0) {
        const s = i - m;
        const cand = prev[s] === NEG ? NEG : prev[s] - prefix[s];
        if (cand > best) best = cand;
      }
      let v = cur[i - 1]; // element i-1 unused
      if (best !== NEG) { const w = best + prefix[i]; if (w > v) v = w; }
      cur[i] = v;
    }
    prev = cur;
  }
  return prev[n];
};
