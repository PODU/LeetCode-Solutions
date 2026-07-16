// branch off it, so the path is unique. O(mn)
/**
 * @param {number} m
 * @param {number} n
 * @return {string[]}
 */
var createGrid = function (m, n) {
  const res = ['.'.repeat(n)];
  for (let i = 1; i < m; i++) res.push('#'.repeat(n - 1) + '.');
  return res;
};
