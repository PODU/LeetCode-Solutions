// XOR all elements; answer = number of set bits in (xor ^ k). O(n)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minOperations = function (nums, k) {
  let x = k;
  for (const v of nums) x ^= v;
  let c = 0;
  while (x) { c += x & 1; x >>>= 1; }
  return c;
};
