// indices over those passes. For each start, walk the bits of k. O(n log k)
/**
 * @param {number[]} receiver
 * @param {number} k
 * @return {number}
 */
var getMaxFunctionValue = function (receiver, k) {
  const n = receiver.length;
  const LOG = 35; // k <= 1e10 < 2^34
  const dest = Array.from({ length: LOG }, () => new Array(n));
  const sum = Array.from({ length: LOG }, () => new Array(n));
  for (let i = 0; i < n; i++) { dest[0][i] = receiver[i]; sum[0][i] = receiver[i]; }
  for (let j = 1; j < LOG; j++) {
    for (let i = 0; i < n; i++) {
      const mid = dest[j - 1][i];
      dest[j][i] = dest[j - 1][mid];
      sum[j][i] = sum[j - 1][i] + sum[j - 1][mid];
    }
  }
  const K = BigInt(k);
  let best = 0n;
  for (let i = 0; i < n; i++) {
    let cur = i;
    let total = BigInt(i);
    for (let j = 0; j < LOG; j++) {
      if ((K >> BigInt(j)) & 1n) {
        total += BigInt(sum[j][cur]);
        cur = dest[j][cur];
      }
    }
    if (total > best) best = total;
  }
  return Number(best);
};
