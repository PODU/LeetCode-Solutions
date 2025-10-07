// same as the I version but with larger limits, so avoid the per-position trie re-walk
// reach[i] = length of the longest prefix of any word that matches target starting at i
// for each word w, the Z-function of (w + separator + target) gives, at each target
// position, the length of the longest common prefix with w -- take the max into reach[]
// then it is jump game II: from i we may cover up to i+reach[i]; greedily count the
// minimum number of segments to cover the whole target. O(sum(|w|) + words * |target|)
/**
 * @param {string[]} words
 * @param {string} target
 * @return {number}
 */
var minValidStrings = function (words, target) {
  const n = target.length;
  const reach = new Int32Array(n);
  for (const w of words) {
    const s = w + '\x00' + target;
    const L = s.length;
    const z = new Int32Array(L);
    let l = 0, r = 0;
    for (let i = 1; i < L; i++) {
      if (i < r) z[i] = Math.min(r - i, z[i - l]);
      while (i + z[i] < L && s.charCodeAt(z[i]) === s.charCodeAt(i + z[i])) z[i]++;
      if (i + z[i] > r) { l = i; r = i + z[i]; }
    }
    const off = w.length + 1;
    const wl = w.length;
    for (let i = 0; i < n; i++) {
      let zz = z[off + i];
      if (zz > wl) zz = wl;
      if (zz > reach[i]) reach[i] = zz;
    }
  }
  let ans = 0, end = 0, far = 0, i = 0;
  while (end < n) {
    while (i <= end && i < n) { if (i + reach[i] > far) far = i + reach[i]; i++; }
    if (far <= end) return -1;
    ans++; end = far;
  }
  return ans;
};
