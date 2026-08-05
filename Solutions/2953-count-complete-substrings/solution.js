// can't cross a bigger jump). In each block, for each distinct-char count c
// (1..26), slide a fixed window of length c*k counting chars with freq exactly k;
// window valid iff that count == c. O(26 * n)
/**
 * @param {string} word
 * @param {number} k
 * @return {number}
 */
var countCompleteSubstrings = function (word, k) {
  const n = word.length;
  let total = 0;
  let start = 0;
  const processBlock = (l, r) => { // [l, r)
    const len = r - l;
    for (let c = 1; c <= 26; c++) {
      const w = c * k;
      if (w > len) break;
      const freq = new Int32Array(26);
      let exactK = 0;
      for (let i = l; i < r; i++) {
        const ch = word.charCodeAt(i) - 97;
        freq[ch]++;
        if (freq[ch] === k) exactK++;
        else if (freq[ch] === k + 1) exactK--;
        if (i - l >= w) {
          const out = word.charCodeAt(i - w) - 97;
          if (freq[out] === k) exactK--;
          else if (freq[out] === k + 1) exactK++;
          freq[out]--;
        }
        if (i - l >= w - 1 && exactK === c) total++;
      }
    }
  };
  for (let i = 1; i <= n; i++) {
    if (i === n || Math.abs(word.charCodeAt(i) - word.charCodeAt(i - 1)) > 2) {
      processBlock(start, i);
      start = i;
    }
  }
  return total;
};
