/**
 * @param {string} moves
 * @return {number}
 */
var furthestDistanceFromOrigin = function (moves) {
  let L = 0, R = 0, U = 0;
  for (const c of moves) { if (c === 'L') L++; else if (c === 'R') R++; else U++; }
  return Math.abs(L - R) + U;
};
