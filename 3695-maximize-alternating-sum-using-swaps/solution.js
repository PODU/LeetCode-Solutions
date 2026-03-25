// swaps are transpositions; within a connected component of indices any permutation of the values is reachable. Each
// (subtracted) to maximize that component's contribution independently. Union-find + per-component sort. O(n log n)
/**
 * @param {number[]} nums
 * @param {number[][]} swaps
 * @return {number}
 */
var maxAlternatingSum = function (nums, swaps) {
  const n = nums.length;
  const parent = new Int32Array(n);
  for (let i = 0; i < n; i++) parent[i] = i;
  const find = (x) => { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; };
  for (const [a, b] of swaps) {
    const ra = find(a), rb = find(b);
    if (ra !== rb) parent[ra] = rb;
  }
  // group indices by component root
  const groups = new Map();
  for (let i = 0; i < n; i++) {
    const r = find(i);
    if (!groups.has(r)) groups.set(r, []);
    groups.get(r).push(i);
  }
  let total = 0;
  for (const idxs of groups.values()) {
    let plus = 0;
    for (const i of idxs) if ((i & 1) === 0) plus++;
    const vals = idxs.map(i => nums[i]).sort((x, y) => y - x);
    for (let t = 0; t < vals.length; t++) total += t < plus ? vals[t] : -vals[t];
  }
  return total;
};
