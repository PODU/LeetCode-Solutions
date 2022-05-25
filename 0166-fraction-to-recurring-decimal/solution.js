/**
 * @param {number} numerator
 * @param {number} denominator
 * @return {string}
 */
var fractionToDecimal = function(numerator, denominator) {
  if (numerator === 0) return '0';

  let num = BigInt(numerator);
  let den = BigInt(denominator);

  const negative = (num < 0n) !== (den < 0n);
  if (num < 0n) num = -num;
  if (den < 0n) den = -den;

  let result = negative ? '-' : '';
  result += (num / den).toString();

  let remainder = num % den;
  if (remainder === 0n) return result;

  result += '.';
  const seen = new Map(); // remainder -> index in fractional string
  const frac = [];

  while (remainder !== 0n) {
    if (seen.has(remainder)) {
      const pos = seen.get(remainder);
      frac.splice(pos, 0, '(');
      frac.push(')');
      return result + frac.join('');
    }
    seen.set(remainder, frac.length);
    remainder *= 10n;
    frac.push((remainder / den).toString());
    remainder %= den;
  }

  return result + frac.join('');
};
