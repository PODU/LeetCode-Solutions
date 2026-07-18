// final distance = |R-L| + |U-D| + (#underscores), each '_' aimed at the
// target quadrant. O(n)
/**
 * @param {string} moves
 * @return {number}
 */
var maxDistance = function (moves) {
  let x = 0, y = 0, w = 0;
  for (const c of moves) {
    if (c === 'R') x++;
    else if (c === 'L') x--;
    else if (c === 'U') y++;
    else if (c === 'D') y--;
    else w++;
  }
  return Math.abs(x) + Math.abs(y) + w;
};
