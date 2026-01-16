// node reaches a contiguous window; a consecutive gap > maxDiff splits connected components. Within a
// component the shortest path from sorted position a to b (a<b) is a greedy "furthest reach" jump game:
// far[p] = rightmost position with value <= value[p]+maxDiff, and the minimum number of hops is found by
// components -> -1, else count the jumps (symmetric, so only rightward jumps are needed)
/**
 * @param {number} n
 * @param {number[]} nums
 * @param {number} maxDiff
 * @param {number[][]} queries
 * @return {number[]}
 */
var pathExistenceQueries = function (n, nums, maxDiff, queries) {
  const order = [...Array(n).keys()].sort((a, b) => nums[a] - nums[b]);
  const rank = new Int32Array(n); // node -> sorted position
  const val = new Int32Array(n); // sorted values
  for (let p = 0; p < n; p++) { rank[order[p]] = p; val[p] = nums[order[p]]; }

  const comp = new Int32Array(n);
  for (let p = 1; p < n; p++) comp[p] = comp[p - 1] + (val[p] - val[p - 1] > maxDiff ? 1 : 0);

  // far[p] = rightmost position reachable in one hop (two-pointer since val sorted)
  const far = new Int32Array(n);
  let j = 0;
  for (let p = 0; p < n; p++) {
    if (j < p) j = p;
    while (j + 1 < n && val[j + 1] - val[p] <= maxDiff) j++;
    far[p] = j;
  }

  let LOG = 1;
  while ((1 << LOG) < n) LOG++;
  LOG++;
  const up = [];
  up[0] = far;
  for (let k = 1; k < LOG; k++) {
    const prev = up[k - 1], cur = new Int32Array(n);
    for (let p = 0; p < n; p++) cur[p] = prev[prev[p]];
    up[k] = cur;
  }

  const jumps = (a, b) => { // a < b, same component; min hops from a to b
    if (far[a] >= b) return 1;
    let cur = a, steps = 0;
    for (let k = LOG - 1; k >= 0; k--) {
      if (up[k][cur] < b) { steps += (1 << k); cur = up[k][cur]; }
    }
    return steps + 1; // one final hop from cur reaches >= b
  };

  return queries.map(([u, v]) => {
    if (u === v) return 0;
    let a = rank[u], b = rank[v];
    if (a > b) { const t = a; a = b; b = t; }
    if (comp[a] !== comp[b]) return -1;
    return jumps(a, b);
  });
};
