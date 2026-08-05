// its non-prime neighbors sit in distinct components of sizes s_i. Valid paths using
// exactly p = sum(s_i) (p to each node) + sum_{i<j} s_i*s_j (through p). O(n)
/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
var countPaths = function (n, edges) {
  const isPrime = new Uint8Array(n + 1).fill(1);
  isPrime[0] = 0;
  if (n >= 1) isPrime[1] = 0;
  for (let i = 2; i * i <= n; i++) if (isPrime[i]) for (let j = i * i; j <= n; j += i) isPrime[j] = 0;
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of edges) { adj[u].push(v); adj[v].push(u); }
  const compSize = new Array(n + 1).fill(-1);
  const buildComp = (start) => {
    const stack = [start], nodes = [];
    const seen = new Set([start]);
    while (stack.length) {
      const u = stack.pop();
      nodes.push(u);
      for (const w of adj[u]) if (!isPrime[w] && !seen.has(w)) { seen.add(w); stack.push(w); }
    }
    for (const u of nodes) compSize[u] = nodes.length;
  };
  for (let i = 1; i <= n; i++) if (!isPrime[i] && compSize[i] === -1) buildComp(i);
  let ans = 0;
  for (let p = 1; p <= n; p++) if (isPrime[p]) {
    let sum = 0, pairSum = 0;
    for (const w of adj[p]) if (!isPrime[w]) { const s = compSize[w]; pairSum += sum * s; sum += s; }
    ans += sum + pairSum;
  }
  return ans;
};
