// run the O(n) monotonic-deque dp (window [i-r, i-l] over dp[t]-pref[t]),
// tie-breaking on minimum subarray count. Binary search the smallest lambda
// whose min-count optimum uses <= m subarrays; answer g(lambda) + lambda*m
// subarray. O(n log(maxSum))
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
  const f = new Float64Array(n + 1);
  const cnt = new Int32Array(n + 1);
  const dq = new Int32Array(n + 1);
  const run = (lam) => {
    f[0] = 0; cnt[0] = 0;
    let head = 0, tail = 0;
    for (let i = 1; i <= n; i++) {
      const t = i - l;
      if (t >= 0) {
        const key = f[t] - pref[t];
        while (tail > head) {
          const u = dq[tail - 1];
          const ku = f[u] - pref[u];
          if (ku < key || (ku === key && cnt[u] >= cnt[t])) tail--;
          else break;
        }
        dq[tail++] = t;
      }
      while (tail > head && dq[head] < i - r) head++;
      let bv = f[i - 1], bc = cnt[i - 1];
      if (tail > head) {
        const u = dq[head];
        const cand = f[u] - pref[u] + pref[i] - lam;
        const cc = cnt[u] + 1;
        if (cand > bv || (cand === bv && cc < bc)) { bv = cand; bc = cc; }
      }
      f[i] = bv; cnt[i] = bc;
    }
    return [f[n], cnt[n]];
  };
  const [v0, k0] = run(0);
  if (k0 === 0) {
    // all subarray sums <= 0: must take the best single one
    let best = NEG;
    let head = 0, tail = 0;
    for (let i = l; i <= n; i++) {
      const t = i - l;
      while (tail > head && pref[dq[tail - 1]] >= pref[t]) tail--;
      dq[tail++] = t;
      while (tail > head && dq[head] < i - r) head++;
      const cand = pref[i] - pref[dq[head]];
      if (cand > best) best = cand;
    }
    return best;
  }
  if (k0 <= m) return v0;
  let lo = 1, hi = 10000000001;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    const [, k] = run(mid);
    if (k <= m) hi = mid;
    else lo = mid + 1;
  }
  const [v] = run(lo);
  return v + lo * m;
};
