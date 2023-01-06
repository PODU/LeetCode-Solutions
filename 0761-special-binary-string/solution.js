/**
 * @param {string} s
 * @return {string}
 */
var makeLargestSpecial = function(s) {
  const units = [];
  let balance = 0;
  let start = 0;

  for (let i = 0; i < s.length; i++) {
    balance += s[i] === '1' ? 1 : -1;
    if (balance === 0) {
      const inner = makeLargestSpecial(s.slice(start + 1, i));
      units.push('1' + inner + '0');
      start = i + 1;
    }
  }

  units.sort((a, b) => (a < b ? 1 : a > b ? -1 : 0));
  return units.join('');
};
