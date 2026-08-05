// try all 6 orders of overlapping-merge; keep the shortest, ties broken lex. O(1)
// merges of bounded strings
/**
 * @param {string} a
 * @param {string} b
 * @param {string} c
 * @return {string}
 */
var minimumString = function (a, b, c) {
  const merge = (x, y) => {
    if (x.includes(y)) return x;
    if (y.includes(x)) return y;
    for (let k = Math.min(x.length, y.length); k > 0; k--) {
      if (x.slice(x.length - k) === y.slice(0, k)) return x + y.slice(k);
    }
    return x + y;
  };
  const perms = [[a, b, c], [a, c, b], [b, a, c], [b, c, a], [c, a, b], [c, b, a]];
  let best = null;
  for (const [p, q, r] of perms) {
    const s = merge(merge(p, q), r);
    if (best === null || s.length < best.length || (s.length === best.length && s < best)) best = s;
  }
  return best;
};
