// unless the global min lives only at the last index AND the global max only
// at the first (then 3); n == 2 unsorted is impossible. O(n log n)
/**
 * @param {string} s
 * @return {number}
 */
var minOperations = function (s) {
  const n = s.length;
  const sorted = s.split('').sort().join('');
  if (s === sorted) return 0;
  if (n === 2) return -1;
  let lo = 0, hi = n - 1;
  while (s[lo] === sorted[lo]) lo++;
  while (s[hi] === sorted[hi]) hi--;
  if (!(lo === 0 && hi === n - 1)) return 1;
  const mn = sorted[0], mx = sorted[n - 1];
  const minInPrefix = s.slice(0, n - 1).includes(mn);
  const maxInSuffix = s.slice(1).includes(mx);
  if (minInPrefix || maxInSuffix) return 2;
  return 3;
};
