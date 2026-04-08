// need cap[l]==cap[r]==sum(l+1..r-1). With prefix P: cap[l]==cap[r]==v and
// P[l] == P[r] - 2v. Sweep r counting earlier l (l <= r-2) in a map keyed
// by "v,P[l]". O(n)
/**
 * @param {number[]} capacity
 * @return {number}
 */
var countStableSubarrays = function (capacity) {
  const n = capacity.length;
  const seen = new Map();
  let ans = 0;
  // P[i] = sum of capacity[0..i-1]
  let Pr = 0; // P[r]
  const P = new Array(n + 1);
  P[0] = 0;
  for (let i = 0; i < n; i++) P[i + 1] = P[i] + capacity[i];
  for (let r = 0; r < n; r++) {
    if (r >= 2) {
      const l = r - 2;
      const key = capacity[l] + ',' + P[l];
      seen.set(key, (seen.get(key) || 0) + 1);
    }
    const v = capacity[r];
    const want = v + ',' + (P[r] - 2 * v);
    const c = seen.get(want);
    if (c) ans += c;
  }
  return ans;
};
