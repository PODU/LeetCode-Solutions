// s has length <= 20, so the result stays small enough to build literally
/**
 * @param {string} s
 * @return {string}
 */
var processStr = function (s) {
  let arr = [];
  for (const ch of s) {
    if (ch === '*') { if (arr.length) arr.pop(); }
    else if (ch === '#') { arr = arr.concat(arr); }
    else if (ch === '%') { arr.reverse(); }
    else arr.push(ch);
  }
  return arr.join('');
};
