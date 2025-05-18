// (s[2i], s[2i+1]) must match; count mismatched pairs. O(n)
/**
 * @param {string} s
 * @return {number}
 */
var minChanges = function (s) {
  let c = 0;
  for (let i = 0; i + 1 < s.length; i += 2) if (s[i] !== s[i + 1]) c++;
  return c;
};
