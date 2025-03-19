// offline sliding window: sort logs and queries by time; maintain the set of
/**
 * @param {number} n
 * @param {number[][]} logs
 * @param {number} x
 * @param {number[]} queries
 * @return {number[]}
 */
var countServers = function (n, logs, x, queries) {
  logs.sort((a, b) => a[1] - b[1]);
  const qs = queries.map((t, i) => [t, i]).sort((a, b) => a[0] - b[0]);
  const freq = new Map();
  let active = 0, lo = 0, hi = 0;
  const ans = new Array(queries.length);
  for (const [t, qi] of qs) {
    const left = t - x, right = t;
    while (hi < logs.length && logs[hi][1] <= right) {
      const s = logs[hi][0];
      const c = freq.get(s) || 0;
      if (c === 0) active++;
      freq.set(s, c + 1);
      hi++;
    }
    while (lo < logs.length && logs[lo][1] < left) {
      const s = logs[lo][0];
      const c = freq.get(s);
      freq.set(s, c - 1);
      if (c - 1 === 0) active--;
      lo++;
    }
    ans[qi] = n - active;
  }
  return ans;
};
