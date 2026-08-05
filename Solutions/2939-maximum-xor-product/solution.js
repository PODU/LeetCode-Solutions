// bits >= n are fixed. For bits < n: if a and b agree, x can set both to 1;
// if they differ, exactly one gets the bit — give it to the currently smaller
/**
 * @param {number} a
 * @param {number} b
 * @param {number} n
 * @return {number}
 */
var maximumXorProduct = function (a, b, n) {
  const MOD = 1000000007n;
  let A = BigInt(a), B = BigInt(b);
  for (let bit = BigInt(n - 1); bit >= 0n; bit--) {
    const mask = 1n << bit;
    const abit = A & mask, bbit = B & mask;
    if ((abit !== 0n) === (bbit !== 0n)) {
      A |= mask;
      B |= mask;
    } else {
      if (A < B) { A |= mask; B &= ~mask; }
      else { B |= mask; A &= ~mask; }
    }
  }
  return Number((A % MOD) * (B % MOD) % MOD);
};
