// each operation doubles the string, so its length after all ops is 2^(ops.length) and k
// can be up to that (use BigInt). Trace position k (0-indexed) backward: at operation t the
/**
 * @param {number} k
 * @param {number[]} operations
 * @return {character}
 */
var kthCharacter = function (k, operations) {
  let pos = BigInt(k) - 1n; // 0-indexed
  let shifts = 0;
  for (let t = operations.length - 1; t >= 0 && pos > 0n; t--) {
    const half = 1n << BigInt(t);
    if (pos >= half) {
      pos -= half;
      if (operations[t] === 1) shifts++;
    }
  }
  return String.fromCharCode(97 + (shifts % 26));
};
