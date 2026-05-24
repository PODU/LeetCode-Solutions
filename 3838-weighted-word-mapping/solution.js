// sum letter weights per word, mod 26, map 0->'z' ... 25->'a'. O(total chars)
/**
 * @param {string[]} words
 * @param {number[]} weights
 * @return {string}
 */
var mapWordWeights = function (words, weights) {
  let out = '';
  for (const w of words) {
    let s = 0;
    for (let i = 0; i < w.length; i++) s += weights[w.charCodeAt(i) - 97];
    out += String.fromCharCode(122 - (s % 26));
  }
  return out;
};
