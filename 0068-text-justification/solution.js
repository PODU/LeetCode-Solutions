/**
 * @param {string[]} words
 * @param {number} maxWidth
 * @return {string[]}
 */
var fullJustify = function (words, maxWidth) {
  const res = [];
  const n = words.length;
  let i = 0;

  while (i < n) {
    let j = i;
    let lineLen = 0; // sum of word lengths + minimum single spaces
    while (j < n && lineLen + words[j].length + (j - i) <= maxWidth) {
      lineLen += words[j].length;
      j++;
    }

    const count = j - i; // words on this line
    const gaps = count - 1;
    let line;

    if (j === n || count === 1) {
      line = words.slice(i, j).join(' ');
      line += ' '.repeat(maxWidth - line.length);
    } else {
      // fully justify: spread (maxWidth - lineLen) spaces over gaps,
      const totalSpaces = maxWidth - lineLen;
      const base = Math.floor(totalSpaces / gaps);
      let extra = totalSpaces % gaps;
      let parts = words[i];
      for (let k = i + 1; k < j; k++) {
        const pad = base + (extra > 0 ? 1 : 0);
        if (extra > 0) extra--;
        parts += ' '.repeat(pad) + words[k];
      }
      line = parts;
    }

    res.push(line);
    i = j;
  }

  return res;
};
