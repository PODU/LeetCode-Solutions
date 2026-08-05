/**
 * @param {string} s
 * @return {number}
 */
var scoreOfString = function (s) {
  let t = 0;
  for (let i = 0; i + 1 < s.length; i++) t += Math.abs(s.charCodeAt(i) - s.charCodeAt(i + 1));
  return t;
};
