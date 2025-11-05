// split s and t into k equal blocks of length n/k. Rearranging s's blocks can form t iff the two
// multisets of blocks are identical. Count s's blocks in a map, then consume them with t's blocks
/**
 * @param {string} s
 * @param {string} t
 * @param {number} k
 * @return {boolean}
 */
var isPossibleToRearrange = function (s, t, k) {
  const n = s.length, len = n / k;
  const m = new Map();
  for (let i = 0; i < n; i += len) { const a = s.substr(i, len); m.set(a, (m.get(a) || 0) + 1); }
  for (let i = 0; i < n; i += len) {
    const b = t.substr(i, len);
    const c = m.get(b);
    if (!c) return false;
    if (c === 1) m.delete(b); else m.set(b, c - 1);
  }
  return true;
};
