// total. Return the smallest such k in [1, n-1]. O(n)
/**
 * @param {number[]} possible
 * @return {number}
 */
var minimumLevels = function (possible) {
  const n = possible.length;
  let total = 0;
  for (const x of possible) total += x === 1 ? 1 : -1;
  let pre = 0;
  for (let k = 1; k < n; k++) {
    pre += possible[k - 1] === 1 ? 1 : -1;
    if (2 * pre > total) return k;
  }
  return -1;
};
