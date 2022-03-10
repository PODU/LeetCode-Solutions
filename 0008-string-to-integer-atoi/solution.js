/**
 * @param {string} s
 * @return {number}
 */
var myAtoi = function (s) {
  let i = 0, n = s.length;
  while (i < n && s[i] === ' ') i++;
  let sign = 1;
  if (i < n && (s[i] === '+' || s[i] === '-')) { if (s[i] === '-') sign = -1; i++; }
  let num = 0;
  const INT_MAX = 2 ** 31 - 1, INT_MIN = -(2 ** 31);
  while (i < n && s[i] >= '0' && s[i] <= '9') {
    num = num * 10 + (s.charCodeAt(i) - 48);
    if (sign === 1 && num > INT_MAX) return INT_MAX;
    if (sign === -1 && -num < INT_MIN) return INT_MIN;
    i++;
  }
  return sign * num;
};
