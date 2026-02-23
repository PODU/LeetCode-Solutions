// from its old class tree and inserting into the new one. O((n + q) log n)
/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var popcountDepth = function (nums, queries) {
  const n = nums.length;
  const pc = (v) => { let c = 0; while (v > 0) { if (v % 2 === 1) c++; v = Math.floor(v / 2); } return c; };
  const depthOf = (v) => { let d = 0; while (v !== 1) { v = pc(v); d++; } return d; };

  const CLASSES = 6;
  const trees = [];
  for (let c = 0; c < CLASSES; c++) trees.push(new Int32Array(n + 1));
  const upd = (tree, i, delta) => { for (i += 1; i <= n; i += i & -i) tree[i] += delta; };
  const pref = (tree, i) => { let s = 0; for (i += 1; i > 0; i -= i & -i) s += tree[i]; return s; };

  const cls = new Int8Array(n);
  for (let i = 0; i < n; i++) { const d = depthOf(nums[i]); cls[i] = d; if (d < CLASSES) upd(trees[d], i, 1); }

  const ans = [];
  for (const q of queries) {
    if (q[0] === 1) {
      const l = q[1], r = q[2], k = q[3];
      if (k < CLASSES) ans.push(pref(trees[k], r) - (l > 0 ? pref(trees[k], l - 1) : 0));
      else ans.push(0);
    } else {
      const idx = q[1], val = q[2];
      const oldc = cls[idx];
      if (oldc < CLASSES) upd(trees[oldc], idx, -1);
      const nc = depthOf(val);
      cls[idx] = nc;
      if (nc < CLASSES) upd(trees[nc], idx, 1);
      nums[idx] = val;
    }
  }
  return ans;
};
