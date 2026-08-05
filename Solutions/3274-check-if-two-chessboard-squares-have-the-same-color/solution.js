/**
 * @param {string} coordinate1
 * @param {string} coordinate2
 * @return {boolean}
 */
var checkTwoChessboards = function (coordinate1, coordinate2) {
  const p = (c) => (c.charCodeAt(0) - 97 + (c.charCodeAt(1) - 49)) & 1;
  return p(coordinate1) === p(coordinate2);
};
