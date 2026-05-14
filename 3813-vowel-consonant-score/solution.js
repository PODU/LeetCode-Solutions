/**
 * @param {string} s
 * @return {number}
 */
var vowelConsonantScore = function (s) {
  let v = 0, c = 0;
  for (const ch of s) {
    if (ch >= 'a' && ch <= 'z') {
      if ('aeiou'.includes(ch)) v++; else c++;
    }
  }
  return c > 0 ? Math.floor(v / c) : 0;
};
