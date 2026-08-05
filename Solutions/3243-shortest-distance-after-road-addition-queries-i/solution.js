/**
 * @param {number} n
 * @param {number[][]} queries
 * @return {number[]}
 */
var shortestDistanceAfterQueries = function (n, queries) {
  const adj = Array.from({ length: n }, () => []);
  for (let i = 0; i < n - 1; i++) adj[i].push(i + 1);
  const ans = [];
  for (const [u, v] of queries) {
    adj[u].push(v);
    const dist = new Int32Array(n).fill(-1);
    dist[0] = 0;
    const q = [0];
    let qi = 0;
    while (qi < q.length) {
      const c = q[qi++];
      if (c === n - 1) break;
      for (const nb of adj[c]) if (dist[nb] === -1) { dist[nb] = dist[c] + 1; q.push(nb); }
    }
    ans.push(dist[n - 1]);
  }
  return ans;
};
