/**
 * @param {string} s
 * @return {number}
 */
// palindrome Partitioning II Precompute isPal[i][j] palindrome DP table
var minCut = function(s) {
  const n = s.length;
  if (n <= 1) return 0;

  const isPal = Array.from({ length: n }, () => new Array(n).fill(false));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = i; j < n; j++) {
      if (s[i] === s[j] && (j - i < 2 || isPal[i + 1][j - 1])) {
        isPal[i][j] = true;
      }
    }
  }

  const cut = new Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    if (isPal[0][i]) {
      cut[i] = 0;
      continue;
    }
    let best = i; // worst case: cut before every char
    for (let j = 1; j <= i; j++) {
      if (isPal[j][i] && cut[j - 1] + 1 < best) {
        best = cut[j - 1] + 1;
      }
    }
    cut[i] = best;
  }
  return cut[n - 1];
};
