// words[i] is prefix AND suffix of words[j] iff the first |words[i]| paired
// characters of words[j] match, where the pair at position k is
// (w[k], w[len-1-k]). Build a trie keyed by those char pairs; inserting each
// word, sum the terminal-counts along its path (earlier words that are a
// prefix+suffix of it). O(sum of lengths)
/**
 * @param {string[]} words
 * @return {number}
 */
var countPrefixSuffixPairs = function (words) {
  let ans = 0;
  const root = { cnt: 0, ch: new Map() };
  for (const w of words) {
    const n = w.length;
    let node = root;
    for (let i = 0; i < n; i++) {
      const key = w.charCodeAt(i) * 128 + w.charCodeAt(n - 1 - i);
      let nx = node.ch.get(key);
      if (!nx) { nx = { cnt: 0, ch: new Map() }; node.ch.set(key, nx); }
      node = nx;
      ans += node.cnt;
    }
    node.cnt++;
  }
  return ans;
};
