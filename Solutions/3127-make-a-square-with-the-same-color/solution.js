// for each 2x2 square, if it already has 3+ cells of one color it can be made
// uniform by flipping at most one cell. O(1)
/**
 * @param {character[][]} grid
 * @return {boolean}
 */
var canMakeSquare = function (grid) {
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
    let b = 0;
    for (let di = 0; di < 2; di++) for (let dj = 0; dj < 2; dj++) if (grid[i + di][j + dj] === 'B') b++;
    if (b >= 3 || b <= 1) return true;
  }
  return false;
};
