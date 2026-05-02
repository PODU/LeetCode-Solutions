// keep every occurrence of the letter with the largest total cost; delete
// the rest. Answer = total - max per-letter cost sum. O(n)
/**
 * @param {string} s
 * @param {number[]} cost
 * @return {number}
 */
var minCost = function (s, cost) {
  const sums = new Float64Array(26);
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    total += cost[i];
    sums[s.charCodeAt(i) - 97] += cost[i];
  }
  let best = 0;
  for (let c = 0; c < 26; c++) if (sums[c] > best) best = sums[c];
  return total - best;
};
