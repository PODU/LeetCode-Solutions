/**
 * @param {number} n
 * @return {number}
 */
var minimumFlips = function (n) {
  const s = n.toString(2);
  let ans = 0;
  for (let i = 0, j = s.length - 1; i < j; i++, j--) if (s[i] !== s[j]) ans += 2;
  return ans;
};
