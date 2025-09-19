// track (row, col); each command moves one cell. Final position = row*n + col
/**
 * @param {number} n
 * @param {string[]} commands
 * @return {number}
 */
var finalPositionOfSnake = function (n, commands) {
  let r = 0, c = 0;
  for (const cmd of commands) {
    if (cmd === 'UP') r--;
    else if (cmd === 'DOWN') r++;
    else if (cmd === 'LEFT') c--;
    else c++;
  }
  return r * n + c;
};
