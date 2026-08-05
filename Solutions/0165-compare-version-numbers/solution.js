/**
 * @param {string} version1
 * @param {string} version2
 * @return {number}
 */
// split both versions on '.', compare revision integers left to right
var compareVersion = function(version1, version2) {
  const a = version1.split('.');
  const b = version2.split('.');
  const len = Math.max(a.length, b.length);
  for (let i = 0; i < len; i++) {
    const x = i < a.length ? parseInt(a[i], 10) : 0;
    const y = i < b.length ? parseInt(b[i], 10) : 0;
    if (x < y) return -1;
    if (x > y) return 1;
  }
  return 0;
};
