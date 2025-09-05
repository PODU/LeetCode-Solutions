/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var getEncryptedString = function (s, k) {
  const n = s.length;
  let r = '';
  for (let i = 0; i < n; i++) r += s[(i + k) % n];
  return r;
};
