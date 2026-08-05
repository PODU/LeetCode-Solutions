/**
 * @param {number} a @param {number} b @param {number} c
 * @param {number} d @param {number} e @param {number} f
 * @return {number}
 */
var minMovesToCaptureTheQueen = function (a, b, c, d, e, f) {
  const between = (x, m, y) => Math.min(x, y) < m && m < Math.max(x, y);
  // rook (a,b) -> queen (e,f)
  let rook = false;
  if (a === e) rook = !(c === a && between(b, d, f)); // bishop blocks?
  else if (b === f) rook = !(d === b && between(a, c, e));
  // bishop (c,d) -> queen (e,f) on a diagonal
  let bishop = false;
  if (Math.abs(c - e) === Math.abs(d - f)) {
    // rook blocks if on same diagonal segment between
    const blocked = Math.abs(a - c) === Math.abs(b - d) &&
      Math.abs(a - e) === Math.abs(b - f) &&
      between(c, a, e) && between(d, b, f);
    bishop = !blocked;
  }
  return (rook || bishop) ? 1 : 2;
};
