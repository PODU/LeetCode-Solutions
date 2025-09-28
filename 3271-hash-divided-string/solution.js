// sum mod 26 and append that letter. O(n)
/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var stringHash = function (s, k) {
  const n = s.length;
  const A = 'a'.charCodeAt(0);
  let res = '';
  for (let start = 0; start < n; start += k) {
    let sum = 0;
    for (let j = start; j < start + k; j++) sum += s.charCodeAt(j) - A;
    res += String.fromCharCode(A + (sum % 26));
  }
  return res;
};
