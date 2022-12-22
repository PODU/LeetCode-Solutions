/**
 * @param {string[]} words
 * @return {string}
 */
// sort words by length ascending, then lexicographically
var longestWord = function(words) {
  words.sort((a, b) => a.length - b.length || (a < b ? -1 : a > b ? 1 : 0));

  const buildable = new Set(['']);
  let best = '';

  for (const word of words) {
    if (buildable.has(word.slice(0, -1))) {
      buildable.add(word);
      if (
        word.length > best.length ||
        (word.length === best.length && word < best)
      ) {
        best = word;
      }
    }
  }

  return best;
};
