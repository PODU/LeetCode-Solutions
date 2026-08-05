/**
 * @param {string[]} words
 * @return {number}
 */
var maximumNumberOfStringPairs = function (words) {
  const seen = new Set();
  let pairs = 0;
  for (const w of words) {
    const rev = w.split('').reverse().join('');
    if (seen.has(rev)) pairs++;
    else seen.add(w);
  }
  return pairs;
};
