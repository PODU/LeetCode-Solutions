// of time), because every removed sign between g_{t-1} and g_t merged rightward into g_t. Total time =
// sum (pos[g_{t+1}]-pos[g_t]) * (P[g_t]-P[g_{t-1}]). DP over (count kept, current kept i, previous kept p)
/**
 * @param {number} l
 * @param {number} n
 * @param {number} k
 * @param {number[]} position
 * @param {number[]} time
 * @return {number}
 */
var minTravelTime = function (l, n, k, position, time) {
  const P = new Array(n);
  P[0] = time[0];
  for (let i = 1; i < n; i++) P[i] = P[i - 1] + time[i];
  const pref = (idx) => (idx < 0 ? 0 : P[idx]); // P[-1] = 0
  const kept = n - k; // number of kept signs
  const NONE = n; // sentinel for "no previous"
  const INF = Infinity;
  // dp[i][p] for a fixed count c: min cost with last kept = i, previous kept = p
  let dp = Array.from({ length: n }, () => new Float64Array(n + 1).fill(INF));
  dp[0][NONE] = 0; // count = 1: only sign 0 placed, no previous
  for (let c = 1; c < kept; c++) {
    const nd = Array.from({ length: n }, () => new Float64Array(n + 1).fill(INF));
    for (let i = 0; i < n; i++) {
      for (let p = 0; p <= n; p++) {
        const base = dp[i][p];
        if (base === INF) continue;
        const Tleft = P[i] - pref(p === NONE ? -1 : p);
        for (let nxt = i + 1; nxt < n; nxt++) {
          const cost = base + (position[nxt] - position[i]) * Tleft;
          if (cost < nd[nxt][i]) nd[nxt][i] = cost;
        }
      }
    }
    dp = nd;
  }
  let ans = INF;
  for (let p = 0; p <= n; p++) if (dp[n - 1][p] < ans) ans = dp[n - 1][p];
  return ans;
};
