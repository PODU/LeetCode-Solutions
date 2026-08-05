// repunit remainder walk: r = (r*10 + 1) % k; k distinct remainders max
// O(k)
/**
 * @param {number} k
 * @return {number}
 */
var minAllOneMultiple = function (k) {
  let r = 0;
  for (let len = 1; len <= k; len++) {
    r = (r * 10 + 1) % k;
    if (r === 0) return len;
  }
  return -1;
};
