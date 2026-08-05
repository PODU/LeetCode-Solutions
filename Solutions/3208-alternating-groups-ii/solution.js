// circular; slide over 2n-ish positions tracking the length of the alternating run
// count such windows across all n starting positions. O(n)
/**
 * @param {number[]} colors
 * @param {number} k
 * @return {number}
 */
var numberOfAlternatingGroups = function (colors, k) {
  const n = colors.length;
  let ans = 0, run = 1;
  for (let i = 1; i < n + k - 1; i++) {
    const cur = colors[i % n], prev = colors[(i - 1) % n];
    run = cur !== prev ? run + 1 : 1;
    if (i >= k - 1 && run >= k) ans++;
  }
  return ans;
};
