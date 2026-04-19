// filter zero digits, parse, multiply by digit sum. O(digits)
/**
 * @param {number} n
 * @return {number}
 */
var sumAndMultiply = function (n) {
  const t = String(n).replace(/0/g, '');
  if (t === '') return 0;
  const x = Number(t);
  let sum = 0;
  for (const ch of t) sum += ch.charCodeAt(0) - 48;
  return x * sum;
};
