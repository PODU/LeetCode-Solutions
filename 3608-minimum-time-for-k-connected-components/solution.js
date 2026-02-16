/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} k
 * @return {number}
 */
var minTime = function (n, edges, k) {
  const parent = new Int32Array(n);
  const find = (x) => { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; };
  const componentsWithTimeGt = (t) => {
    for (let i = 0; i < n; i++) parent[i] = i;
    let comp = n;
    for (const e of edges) {
      if (e[2] > t) { const a = find(e[0]), b = find(e[1]); if (a !== b) { parent[a] = b; comp--; } }
    }
    return comp;
  };
  const cand = new Set([0]);
  for (const e of edges) cand.add(e[2]);
  const arr = Array.from(cand).sort((a, b) => a - b);
  // smallest t with components >= k (monotone true region at the top)
  let lo = 0, hi = arr.length - 1, ans = arr[arr.length - 1];
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (componentsWithTimeGt(arr[mid]) >= k) { ans = arr[mid]; hi = mid - 1; } else lo = mid + 1;
  }
  return ans;
};
