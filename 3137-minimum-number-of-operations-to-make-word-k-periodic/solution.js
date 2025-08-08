// split into n/k blocks of length k; each op copies one block onto another, so to
// make all equal keep the most frequent block: answer = (#blocks) - maxFreq. O(n)
/**
 * @param {string} word
 * @param {number} k
 * @return {number}
 */
var minimumOperationsToMakeKPeriodic = function (word, k) {
  const cnt = new Map();
  const total = word.length / k;
  let mx = 0;
  for (let i = 0; i < word.length; i += k) {
    const b = word.slice(i, i + k);
    const c = (cnt.get(b) || 0) + 1;
    cnt.set(b, c);
    if (c > mx) mx = c;
  }
  return total - mx;
};
