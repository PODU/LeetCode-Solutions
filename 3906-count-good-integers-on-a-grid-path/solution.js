// the 7 path cells are increasing row-major digit positions; digit DP over
// the 16-digit zero-padded string with state (pos, last path digit, tight)
// f(r) - f(l-1). O(16 * 11 * 10) per bound
/**
 * @param {number} l
 * @param {number} r
 * @param {string} directions
 * @return {number}
 */
var countGoodIntegersOnPath = function (l, r, directions) {
  const onPath = new Uint8Array(16);
  let row = 0, col = 0;
  onPath[0] = 1;
  for (const ch of directions) {
    if (ch === 'D') row++; else col++;
    onPath[row * 4 + col] = 1;
  }
  function f(N) {
    if (N < 0) return 0;
    let s = String(N);
    s = '0'.repeat(16 - s.length) + s;
    const memo = new Map();
    function go(pos, last, tight) {
      if (pos === 16) return 1;
      const key = pos * 11 + last;
      if (!tight && memo.has(key)) return memo.get(key);
      const hi = tight ? s.charCodeAt(pos) - 48 : 9;
      let res = 0;
      for (let d = 0; d <= hi; d++) {
        if (onPath[pos]) {
          if (d < last) continue;
          res += go(pos + 1, d, tight && d === hi);
        } else {
          res += go(pos + 1, last, tight && d === hi);
        }
      }
      if (!tight) memo.set(key, res);
      return res;
    }
    return go(0, 0, true);
  }
  return f(r) - f(l - 1);
};
