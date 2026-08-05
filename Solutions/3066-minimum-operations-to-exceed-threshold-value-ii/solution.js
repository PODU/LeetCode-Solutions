// repeatedly take the two smallest x<=y, replace with min*2+max = 2x+y, until
// the minimum is >= k. Min-heap; BigInt values since combined sums can exceed
// 2^53. O(n log n)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minOperations = function (nums, k) {
  const h = nums.map(BigInt);
  const K = BigInt(k);
  // build min-heap
  const down = (i) => {
    const n = h.length;
    for (; ;) {
      let l = 2 * i + 1, r = l + 1, s = i;
      if (l < n && h[l] < h[s]) s = l;
      if (r < n && h[r] < h[s]) s = r;
      if (s === i) break;[h[s], h[i]] = [h[i], h[s]]; i = s;
    }
  };
  const up = (i) => { while (i) { const p = (i - 1) >> 1; if (h[p] <= h[i]) break;[h[p], h[i]] = [h[i], h[p]]; i = p; } };
  for (let i = (h.length >> 1) - 1; i >= 0; i--) down(i);
  const pop = () => { const t = h[0], l = h.pop(); if (h.length) { h[0] = l; down(0); } return t; };
  const push = (v) => { h.push(v); up(h.length - 1); };
  let ops = 0;
  while (h.length > 1 && h[0] < K) {
    const x = pop(), y = pop();
    push(x * 2n + y);
    ops++;
  }
  return ops;
};
