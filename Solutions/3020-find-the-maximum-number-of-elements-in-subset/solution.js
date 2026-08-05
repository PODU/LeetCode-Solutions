// for each base value x>1, follow the chain x, x^2, x^4, ... while >=2 copies
// exist (mirror pair), then add the peak if present (else drop to odd length)
// handle 1 separately (all equal). BigInt keys since x^2 exceeds 2^53. O(n log)
/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumLength = function (nums) {
  const cnt = new Map();
  for (const v of nums) { const k = BigInt(v); cnt.set(k, (cnt.get(k) || 0) + 1); }
  let ans = 1;
  const ones = cnt.get(1n) || 0;
  if (ones > 0) ans = Math.max(ans, ones % 2 === 1 ? ones : ones - 1);
  for (const [x] of cnt) {
    if (x === 1n) continue;
    let count = 0, cur = x;
    while ((cnt.get(cur) || 0) >= 2) { count += 2; cur = cur * cur; }
    if ((cnt.get(cur) || 0) >= 1) count += 1; else count -= 1;
    if (count > ans) ans = count;
  }
  return ans;
};
