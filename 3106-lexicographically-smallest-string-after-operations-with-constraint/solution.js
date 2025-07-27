// isn't, spend the remaining budget on this character to move it as low as
/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var getSmallestString = function (s, k) {
  const res = s.split('');
  for (let i = 0; i < res.length; i++) {
    const c = res[i].charCodeAt(0) - 97;
    const d = Math.min(c, 26 - c);
    if (d <= k) { res[i] = 'a'; k -= d; }
    else { res[i] = String.fromCharCode(97 + c - k); k = 0; break; }
  }
  return res.join('');
};
