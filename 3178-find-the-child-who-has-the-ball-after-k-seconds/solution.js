// first half it moves right, otherwise it reflects back. O(1)
/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var numberOfChild = function (n, k) {
  const p = 2 * (n - 1), r = k % p;
  return r < n ? r : p - r;
};
