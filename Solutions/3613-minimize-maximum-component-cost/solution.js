// binary search the answer W: if every kept edge must have weight <= W, then keeping all edges of weight
// <= W merges components maximally, giving the fewest possible components c(W) = n - unions(edges <= W)
// we can always remove more edges to split further (never lowering the max weight), so <= k components is
// {0} plus the distinct edge weights. O((m + candidates) * m * alpha)
/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} k
 * @return {number}
 */
var minCost = function (n, edges, k) {
  const parent = new Int32Array(n);
  const find = (x) => { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; };
  const componentsWithWeightLe = (W) => {
    for (let i = 0; i < n; i++) parent[i] = i;
    let comp = n;
    for (const e of edges) {
      if (e[2] <= W) { const a = find(e[0]), b = find(e[1]); if (a !== b) { parent[a] = b; comp--; } }
    }
    return comp;
  };
  const cand = new Set([0]);
  for (const e of edges) cand.add(e[2]);
  const arr = Array.from(cand).sort((a, b) => a - b);
  let lo = 0, hi = arr.length - 1, ans = arr[arr.length - 1];
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (componentsWithWeightLe(arr[mid]) <= k) { ans = arr[mid]; hi = mid - 1; } else lo = mid + 1;
  }
  return ans;
};
