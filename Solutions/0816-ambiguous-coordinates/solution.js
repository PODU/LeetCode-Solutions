/**
 * @param {string} s
 * @return {string[]}
 */
var ambiguousCoordinates = function(s) {
  const digits = s.slice(1, -1);

  const enumerate = (str) => {
    const out = [];
    const n = str.length;
    // no decimal point: valid unless it has a leading zero (and isn't "0")
    if (n === 1 || str[0] !== '0') out.push(str);
    for (let i = 1; i < n; i++) {
      const intPart = str.slice(0, i);
      const fracPart = str.slice(i);
      if (intPart.length > 1 && intPart[0] === '0') continue; // leading zero
      if (fracPart[fracPart.length - 1] === '0') continue;    // trailing zero
      out.push(intPart + '.' + fracPart);
    }
    return out;
  };

  const results = [];
  for (let i = 1; i < digits.length; i++) {
    const lefts = enumerate(digits.slice(0, i));
    if (!lefts.length) continue;
    const rights = enumerate(digits.slice(i));
    if (!rights.length) continue;
    for (const l of lefts) {
      for (const r of rights) {
        results.push('(' + l + ', ' + r + ')');
      }
    }
  }
  return results;
};
