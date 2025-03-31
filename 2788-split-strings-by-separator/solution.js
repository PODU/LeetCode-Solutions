/**
 * @param {string[]} words
 * @param {character} separator
 * @return {string[]}
 */
var splitWordsBySeparator = function (words, separator) {
  const res = [];
  for (const w of words)
    for (const part of w.split(separator))
      if (part.length) res.push(part);
  return res;
};
