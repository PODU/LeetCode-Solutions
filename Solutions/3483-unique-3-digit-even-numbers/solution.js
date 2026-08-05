/**
 * @param {number[]} digits
 * @return {number}
 */
var totalNumbers = function (digits) {
  const n = digits.length;
  const set = new Set();
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (let l = 0; l < n; l++) {
    if (i === j || i === l || j === l) continue;
    if (digits[i] === 0) continue;
    if (digits[l] % 2 !== 0) continue;
    set.add(digits[i] * 100 + digits[j] * 10 + digits[l]);
  }
  return set.size;
};
