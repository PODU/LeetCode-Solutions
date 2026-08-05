// two scenarios: keep or swap the last pair (latter costs 1). For fixed last values
// (m1, m2), each i must satisfy (a<=m1 && b<=m2) as-is or swapped (count 1 op);
/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var minOperations = function (nums1, nums2) {
  const n = nums1.length;
  const solve = (m1, m2, base) => {
    let ops = base;
    for (let i = 0; i < n - 1; i++) {
      const a = nums1[i], b = nums2[i];
      if (a <= m1 && b <= m2) continue;
      if (b <= m1 && a <= m2) { ops++; continue; }
      return Infinity;
    }
    return ops;
  };
  const best = Math.min(
    solve(nums1[n - 1], nums2[n - 1], 0),
    solve(nums2[n - 1], nums1[n - 1], 1),
  );
  return best === Infinity ? -1 : best;
};
