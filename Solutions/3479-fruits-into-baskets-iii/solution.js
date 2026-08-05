// baskets stores the max remaining capacity; to place a fruit, descend to the leftmost index whose
// subtree max >= the quantity, then mark that basket used (set to -1). O(n log n)
/**
 * @param {number[]} fruits
 * @param {number[]} baskets
 * @return {number}
 */
var numOfUnplacedFruits = function (fruits, baskets) {
  const n = baskets.length;
  const tree = new Float64Array(4 * n);
  const build = (node, l, r) => {
    if (l === r) { tree[node] = baskets[l]; return; }
    const mid = (l + r) >> 1;
    build(2 * node, l, mid); build(2 * node + 1, mid + 1, r);
    tree[node] = Math.max(tree[2 * node], tree[2 * node + 1]);
  };
  build(1, 0, n - 1);
  const place = (node, l, r, q) => {
    if (tree[node] < q) return -1;
    if (l === r) { tree[node] = -1; return l; }
    const mid = (l + r) >> 1;
    let res;
    if (tree[2 * node] >= q) res = place(2 * node, l, mid, q);
    else res = place(2 * node + 1, mid + 1, r, q);
    tree[node] = Math.max(tree[2 * node], tree[2 * node + 1]);
    return res;
  };
  let unplaced = 0;
  for (let i = 0; i < n; i++) if (place(1, 0, n - 1, fruits[i]) === -1) unplaced++;
  return unplaced;
};
