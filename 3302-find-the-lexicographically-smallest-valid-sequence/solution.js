// we must pick an ascending index sequence of size m = |word2| whose characters equal
// word2 with at most one changed position (one mismatch allowed). For the lexicographically
// - if word1[i] == word2[j], take it (exact, costs no budget);
// the single mismatch
// suf[i] = longest suffix of word2 that is an exact subsequence of word1[i..], computed by
// the budget and leaves the most of word1), so this yields the lexicographically smallest
/**
 * @param {string} word1
 * @param {string} word2
 * @return {number[]}
 */
var validSequence = function (word1, word2) {
  const n = word1.length, m = word2.length;
  const suf = new Int32Array(n + 1);
  let k = 0;
  for (let i = n - 1; i >= 0; i--) {
    if (k < m && word1.charCodeAt(i) === word2.charCodeAt(m - 1 - k)) k++;
    suf[i] = k;
  }
  const res = new Array(m);
  let j = 0, used = false;
  for (let i = 0; i < n && j < m; i++) {
    const remaining = m - 1 - j; // word2 chars after this one
    if (word1.charCodeAt(i) === word2.charCodeAt(j)) {
      res[j++] = i;
    } else if (!used && suf[i + 1] >= remaining) {
      res[j++] = i; used = true;
    }
  }
  return j === m ? res : [];
};
