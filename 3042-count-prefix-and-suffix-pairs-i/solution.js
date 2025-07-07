// isPrefixAndSuffix(a,b): a is both a prefix and a suffix of b. Count pairs
// i<j where words[i] is prefix+suffix of words[j]. O(n^2 * L)
/**
 * @param {string[]} words
 * @return {number}
 */
var countPrefixSuffixPairs = function (words) {
  let c = 0;
  for (let i = 0; i < words.length; i++) {
    const a = words[i];
    for (let j = i + 1; j < words.length; j++) {
      const b = words[j];
      if (a.length <= b.length && b.startsWith(a) && b.endsWith(a)) c++;
    }
  }
  return c;
};
