// each computed with a monotonic sliding window that, for every right, shrinks left while
// the window has all 5 vowels and >= t consonants, then adds `left` valid starts
/**
 * @param {string} word
 * @param {number} k
 * @return {number}
 */
var countOfSubstrings = function (word, k) {
  const isVowel = (c) => c === 97 || c === 101 || c === 105 || c === 111 || c === 117;
  const vidx = (c) => c === 97 ? 0 : c === 101 ? 1 : c === 105 ? 2 : c === 111 ? 3 : 4;
  const n = word.length;
  const atLeast = (t) => {
    const vc = new Int32Array(5);
    let have = 0, cons = 0, left = 0, ans = 0;
    for (let right = 0; right < n; right++) {
      const c = word.charCodeAt(right);
      if (isVowel(c)) { if (vc[vidx(c)]++ === 0) have++; } else cons++;
      while (have === 5 && cons >= t) {
        const lc = word.charCodeAt(left);
        if (isVowel(lc)) { if (--vc[vidx(lc)] === 0) have--; } else cons--;
        left++;
      }
      ans += left;
    }
    return ans;
  };
  return atLeast(k) - atLeast(k + 1);
};
