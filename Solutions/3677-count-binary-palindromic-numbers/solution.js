// of n), every L-bit palindrome is < n, and an L-bit palindrome is fixed by its first ceil(L/2) bits with a leading
// 1, giving 2^(ceil(L/2)-1) of them. For L = B, the palindrome value is strictly increasing in the integer formed by
// <= n check. n can reach 10^15 (>32 bits), so everything is done on the binary string, never with 32-bit bit ops
/**
 * @param {number} n
 * @return {number}
 */
var countBinaryPalindromes = function (n) {
  if (n === 0) return 1;
  const bits = n.toString(2);
  const B = bits.length;
  let total = 1; // k = 0
  for (let L = 1; L < B; L++) {
    const h = (L + 1) >> 1; // ceil(L/2)
    total += Math.pow(2, h - 1);
  }
  const h = (B + 1) >> 1;
  const half = bits.slice(0, h);
  const palin = half.split('');
  for (let i = h; i < B; i++) palin[i] = palin[B - 1 - i]; // mirror
  const palinVal = parseInt(palin.join(''), 2);
  const halfVal = parseInt(half, 2);
  const minHalf = Math.pow(2, h - 1); // smallest h-bit value (leading 1)
  total += halfVal - minHalf + (palinVal <= n ? 1 : 0);
  return total;
};
