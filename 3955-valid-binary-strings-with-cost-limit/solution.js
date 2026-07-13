// n <= 12: enumerate all masks, filter no-adjacent-ones and index-sum <= k
/**
 * @param {number} n
 * @param {number} k
 * @return {string[]}
 */
var generateValidStrings = function (n, k) {
  const res = [];
  for (let mask = 0; mask < (1 << n); mask++) {
    if (mask & (mask >> 1)) continue;
    let cost = 0;
    for (let i = 0; i < n; i++) if (mask >> i & 1) cost += i;
    if (cost > k) continue;
    let s = '';
    for (let i = 0; i < n; i++) s += (mask >> i) & 1;
    res.push(s);
  }
  return res;
};
