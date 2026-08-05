// take 1..min(n, floor(target/2)) (no forbidden pair: target/2 is a single element,
/**
 * @param {number} n
 * @param {number} target
 * @return {number}
 */
var minimumPossibleSum = function (n, target) {
  const MOD = 1000000007n;
  const m = Math.min(n, Math.floor(target / 2));
  let sum = (BigInt(m) * BigInt(m + 1)) / 2n; // 1..m
  const rest = n - m;
  if (rest > 0) {
    // target, target+1, ..., target+rest-1
    sum += BigInt(rest) * BigInt(target) + (BigInt(rest - 1) * BigInt(rest)) / 2n;
  }
  return Number(sum % MOD);
};
