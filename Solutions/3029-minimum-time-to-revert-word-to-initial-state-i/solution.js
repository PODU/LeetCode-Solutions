// remaining suffix word[k*t:] is a prefix of word (the rest can be refilled)
// smallest t>=1 with that, or t=ceil(n/k) once k*t>=n. Use the Z-array: the
/**
 * @param {string} word
 * @param {number} k
 * @return {number}
 */
var minimumTimeToInitialState = function (word, k) {
  const n = word.length;
  const z = new Int32Array(n);
  z[0] = n;
  for (let i = 1, l = 0, r = 0; i < n; i++) {
    if (i < r) z[i] = Math.min(r - i, z[i - l]);
    while (i + z[i] < n && word[z[i]] === word[i + z[i]]) z[i]++;
    if (i + z[i] > r) { l = i; r = i + z[i]; }
  }
  for (let t = 1; ; t++) {
    const p = k * t;
    if (p >= n) return t;
    if (z[p] >= n - p) return t;
  }
};
