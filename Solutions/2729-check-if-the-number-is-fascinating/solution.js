/**
 * @param {number} n
 * @return {boolean}
 */
var isFascinating = function (n) {
  const s = '' + n + 2 * n + 3 * n;
  if (s.length !== 9) return false;
  const set = new Set(s);
  return set.size === 9 && !set.has('0');
};
