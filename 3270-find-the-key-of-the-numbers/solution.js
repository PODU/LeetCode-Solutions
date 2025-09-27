/**
 * @param {number} num1
 * @param {number} num2
 * @param {number} num3
 * @return {number}
 */
var generateKey = function (num1, num2, num3) {
  const a = String(num1).padStart(4, '0');
  const b = String(num2).padStart(4, '0');
  const c = String(num3).padStart(4, '0');
  let key = '';
  for (let i = 0; i < 4; i++) key += Math.min(+a[i], +b[i], +c[i]);
  return parseInt(key, 10);
};
