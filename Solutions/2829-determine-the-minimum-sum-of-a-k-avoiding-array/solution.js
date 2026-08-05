// greedily take the smallest integers, skipping x when its complement k-x is
/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var minimumSum = function (n, k) {
  const picked = new Set();
  let sum = 0, x = 1;
  while (picked.size < n) {
    if (!picked.has(k - x)) { picked.add(x); sum += x; }
    x++;
  }
  return sum;
};
