// component. A value of 1 (with n>1) is isolated => false. O(n * sqrt(maxVal))
/**
 * @param {number[]} nums
 * @return {boolean}
 */
var canTraverseAllPairs = function (nums) {
  const n = nums.length;
  if (n === 1) return true;
  const MAX = 100001; // prime nodes live at index n + prime
  const parent = new Int32Array(n + MAX);
  for (let i = 0; i < parent.length; i++) parent[i] = i;
  const find = (x) => {
    while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; }
    return x;
  };
  const union = (a, b) => {
    const ra = find(a), rb = find(b);
    if (ra !== rb) parent[ra] = rb;
  };
  for (let i = 0; i < n; i++) {
    let x = nums[i];
    if (x === 1) return false;
    for (let d = 2; d * d <= x; d++) {
      if (x % d === 0) {
        union(i, n + d);
        while (x % d === 0) x = Math.floor(x / d);
      }
    }
    if (x > 1) union(i, n + x);
  }
  const root = find(0);
  for (let i = 1; i < n; i++) if (find(i) !== root) return false;
  return true;
};
