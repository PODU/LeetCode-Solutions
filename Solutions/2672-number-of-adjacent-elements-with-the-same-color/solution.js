// maintain a running count of equal adjacent pairs; each query only touches the
// two neighbors of the changed index. O(q)
/**
 * @param {number} n
 * @param {number[][]} queries
 * @return {number[]}
 */
var colorTheArray = function (n, queries) {
  const colors = new Int32Array(n); // 0 = uncolored
  let pairs = 0;
  const res = [];
  for (const [idx, col] of queries) {
    const old = colors[idx];
    if (idx > 0 && colors[idx - 1] !== 0 && colors[idx - 1] === old) pairs--;
    if (idx < n - 1 && colors[idx + 1] !== 0 && colors[idx + 1] === old) pairs--;
    colors[idx] = col;
    if (idx > 0 && colors[idx - 1] === col) pairs++;
    if (idx < n - 1 && colors[idx + 1] === col) pairs++;
    res.push(pairs);
  }
  return res;
};
