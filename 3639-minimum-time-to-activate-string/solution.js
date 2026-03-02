// the number of valid substrings (those containing at least one '*') equals the total substrings minus the
// stars only increases the valid count, so it is monotonic in t -- binary search the smallest t such that,
/**
 * @param {string} s
 * @param {number[]} order
 * @param {number} k
 * @return {number}
 */
var minTime = function (s, order, k) {
  const n = s.length;
  const total = (n * (n + 1)) / 2;
  const star = new Uint8Array(n);
  const valid = (t) => {
    star.fill(0);
    for (let i = 0; i <= t; i++) star[order[i]] = 1;
    let gaps = 0, run = 0;
    for (let i = 0; i < n; i++) {
      if (star[i]) { gaps += (run * (run + 1)) / 2; run = 0; }
      else run++;
    }
    gaps += (run * (run + 1)) / 2;
    return total - gaps;
  };
  let lo = 0, hi = n - 1, ans = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (valid(mid) >= k) { ans = mid; hi = mid - 1; } else lo = mid + 1;
  }
  return ans;
};
