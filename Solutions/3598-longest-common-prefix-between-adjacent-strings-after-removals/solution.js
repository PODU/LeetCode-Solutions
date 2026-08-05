// index i only affects the two pairs touching i (lcp[i-1] and lcp[i]) and creates one bridging pair
// suffix maxima of lcp give the untouched maximum in O(1); each word joins at most two bridge comparisons,
// so total prefix work is O(sum of lengths). O(n + total length)
/**
 * @param {string[]} words
 * @return {number[]}
 */
var longestCommonPrefix = function (words) {
  const n = words.length;
  if (n === 1) return [0];
  const lcpLen = (a, b) => {
    const L = Math.min(a.length, b.length);
    let i = 0;
    while (i < L && a.charCodeAt(i) === b.charCodeAt(i)) i++;
    return i;
  };
  const m = n - 1; // number of adjacent pairs
  const lcp = new Int32Array(m);
  for (let j = 0; j < m; j++) lcp[j] = lcpLen(words[j], words[j + 1]);
  const pref = new Int32Array(m), suf = new Int32Array(m);
  for (let j = 0; j < m; j++) pref[j] = j === 0 ? lcp[0] : Math.max(pref[j - 1], lcp[j]);
  for (let j = m - 1; j >= 0; j--) suf[j] = j === m - 1 ? lcp[m - 1] : Math.max(suf[j + 1], lcp[j]);
  const ans = new Array(n);
  for (let i = 0; i < n; i++) {
    let best = 0;
    // untouched pairs with index <= i-2
    if (i - 2 >= 0) best = Math.max(best, pref[i - 2]);
    // untouched pairs with index >= i+1
    if (i + 1 <= m - 1) best = Math.max(best, suf[i + 1]);
    if (i - 1 >= 0 && i + 1 <= n - 1) best = Math.max(best, lcpLen(words[i - 1], words[i + 1]));
    ans[i] = best;
  }
  return ans;
};
