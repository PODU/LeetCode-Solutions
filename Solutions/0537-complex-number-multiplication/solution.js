/**
 * @param {string} num1
 * @param {string} num2
 * @return {string}
 */
var complexNumberMultiply = function(num1, num2) {
  const parse = (s) => {
    const plus = s.lastIndexOf('+');
    const real = parseInt(s.slice(0, plus), 10);
    const imag = parseInt(s.slice(plus + 1, -1), 10); // strip trailing 'i'
    return [real, imag];
  };

  const [a1, b1] = parse(num1);
  const [a2, b2] = parse(num2);

  const real = a1 * a2 - b1 * b2;
  const imag = a1 * b2 + a2 * b1;

  return `${real}+${imag}i`;
};
