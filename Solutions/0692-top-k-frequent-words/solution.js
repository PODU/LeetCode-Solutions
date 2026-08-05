/**
 * @param {string[]} words
 * @param {number} k
 * @return {string[]}
 */
var topKFrequent = function(words, k) {
  const freq = new Map();
  for (const w of words) {
    freq.set(w, (freq.get(w) || 0) + 1);
  }

  const unique = [...freq.keys()];
  unique.sort((a, b) => {
    const fa = freq.get(a);
    const fb = freq.get(b);
    if (fa !== fb) return fb - fa; // higher frequency first
    return a < b ? -1 : a > b ? 1 : 0; // then lexicographically smaller
  });

  return unique.slice(0, k);
};
