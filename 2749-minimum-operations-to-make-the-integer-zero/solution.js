// after k ops, we must write target = num1 - k*num2 as a sum of exactly k powers
// of two. Feasible iff popcount(target) <= k <= target. Try k = 1..60. O(60)
/**
 * @param {number} num1
 * @param {number} num2
 * @return {number}
 */
var makeTheIntegerZero = function (num1, num2) {
  for (let k = 1; k <= 60; k++) {
    const target = num1 - k * num2;
    if (target < k) continue; // need target >= k (max powers = target)
    let bt = BigInt(target), pc = 0n;
    while (bt > 0n) { pc += bt & 1n; bt >>= 1n; }
    if (Number(pc) <= k) return k;
  }
  return -1;
};
