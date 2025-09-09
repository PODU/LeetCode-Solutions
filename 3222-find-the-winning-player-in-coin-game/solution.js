// number of moves is min(x, floor(y/4)); Alice (first) wins iff that count is odd
/**
 * @param {number} x
 * @param {number} y
 * @return {string}
 */
var winningPlayer = function (x, y) {
  const moves = Math.min(x, Math.floor(y / 4));
  return moves % 2 === 1 ? "Alice" : "Bob";
};
