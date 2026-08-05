// for each letter a, precompute the cost to reach every letter b by shifting only forward (summing
// the min of the two directions. Sum min-cost over the string. O(26^2 + n). The total stays below
/**
 * @param {string} s
 * @param {string} t
 * @param {number[]} nextCost
 * @param {number[]} previousCost
 * @return {number}
 */
var shiftDistance = function (s, t, nextCost, previousCost) {
  const cost = Array.from({ length: 26 }, () => new Float64Array(26).fill(Infinity));
  for (let a = 0; a < 26; a++) {
    let f = 0;
    for (let step = 0; step < 26; step++) {
      const b = (a + step) % 26; // reached by `step` forward shifts
      if (f < cost[a][b]) cost[a][b] = f;
      f += nextCost[b];
    }
    let bk = 0;
    for (let step = 0; step < 26; step++) {
      const b = (a - step + 26) % 26; // reached by `step` backward shifts
      if (bk < cost[a][b]) cost[a][b] = bk;
      bk += previousCost[b];
    }
  }
  let ans = 0;
  for (let i = 0; i < s.length; i++) {
    ans += cost[s.charCodeAt(i) - 97][t.charCodeAt(i) - 97];
  }
  return ans;
};
