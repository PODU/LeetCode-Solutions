// emit all y's, then everything else, then all x's. O(n)
/**
 * @param {string} s
 * @param {character} x
 * @param {character} y
 * @return {string}
 */
var rearrangeString = function (s, x, y) {
  let ys = '', xs = '', rest = '';
  for (const c of s) {
    if (c === y) ys += c;
    else if (c === x) xs += c;
    else rest += c;
  }
  return ys + rest + xs;
};
