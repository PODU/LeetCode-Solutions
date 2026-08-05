/**
 * @param {string} s
 * @param {number} numRows
 * @return {string}
 */
var convert = function (s, numRows) {
  if (numRows === 1) return s;
  const rows = Array.from({ length: Math.min(numRows, s.length) }, () => '');
  let r = 0, dir = -1;
  for (const c of s) {
    rows[r] += c;
    if (r === 0 || r === numRows - 1) dir = -dir;
    r += dir;
  }
  return rows.join('');
};
