/**
 * @param {string} s
 * @return {number}
 */
var maxDistinct = function (s) {
  const used = new Uint8Array(26);
  let ans = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i) - 97;
    if (!used[c]) { used[c] = 1; ans++; }
  }
  return ans;
};
