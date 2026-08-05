// deduplicate each day's responses (a Set), tally counts across days, then return the response with the
// highest count, breaking ties by lexicographically smallest
/**
 * @param {string[][]} responses
 * @return {string}
 */
var findCommonResponse = function (responses) {
  const cnt = new Map();
  for (const day of responses) {
    for (const r of new Set(day)) cnt.set(r, (cnt.get(r) || 0) + 1);
  }
  let best = null, bestC = -1;
  for (const [r, c] of cnt) {
    if (c > bestC || (c === bestC && r < best)) { best = r; bestC = c; }
  }
  return best;
};
