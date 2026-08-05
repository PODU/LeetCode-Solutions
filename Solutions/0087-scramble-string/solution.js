/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
var isScramble = function(s1, s2) {
  const n = s1.length;
  if (n !== s2.length) return false;
  if (s1 === s2) return true;

  const A = 97; // 'a'
  const memo = new Uint8Array(n * n * (n + 1));
  const idx = (i, j, len) => (i * n + j) * (n + 1) + len;

  const solve = (i, j, len) => {
    if (len === 1) return s1.charCodeAt(i) === s2.charCodeAt(j);

    const key = idx(i, j, len);
    const cached = memo[key];
    if (cached !== 0) return cached === 1;

    // character-count prune
    const count = new Int32Array(26);
    for (let k = 0; k < len; k++) {
      count[s1.charCodeAt(i + k) - A]++;
      count[s2.charCodeAt(j + k) - A]--;
    }
    for (let c = 0; c < 26; c++) {
      if (count[c] !== 0) {
        memo[key] = 2;
        return false;
      }
    }

    for (let k = 1; k < len; k++) {
      // no swap: prefixes align, suffixes align
      if (solve(i, j, k) && solve(i + k, j + k, len - k)) {
        memo[key] = 1;
        return true;
      }
      // swap: s1 prefix matches s2 suffix, s1 suffix matches s2 prefix
      if (solve(i, j + len - k, k) && solve(i + k, j, len - k)) {
        memo[key] = 1;
        return true;
      }
    }

    memo[key] = 2;
    return false;
  };

  return solve(0, 0, n);
};
