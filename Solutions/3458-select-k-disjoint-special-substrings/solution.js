// A special substring [l,r] is closed: every character inside has all its occurrences inside, and it
// is not the whole string. Its left must be the first occurrence of some character (<=26 starts)
// from each such start extend r to the max last-occurrence of any contained char; if a contained
// char first appears before l the start is invalid. Collect the minimal closed intervals (excluding
/**
 * @param {string} s
 * @param {number} k
 * @return {boolean}
 */
var maxSubstringLength = function (s, k) {
  if (k === 0) return true;
  const n = s.length;
  const first = new Array(26).fill(-1), last = new Array(26).fill(-1);
  for (let i = 0; i < n; i++) {
    const c = s.charCodeAt(i) - 97;
    if (first[c] === -1) first[c] = i;
    last[c] = i;
  }
  const intervals = [];
  for (let c = 0; c < 26; c++) {
    const l = first[c];
    if (l === -1) continue;
    let r = last[c], j = l, ok = true;
    while (j <= r) {
      const cc = s.charCodeAt(j) - 97;
      if (first[cc] < l) { ok = false; break; }
      if (last[cc] > r) r = last[cc];
      j++;
    }
    if (ok && !(l === 0 && r === n - 1)) intervals.push([l, r]);
  }
  intervals.sort((a, b) => a[1] - b[1]);
  let count = 0, lastEnd = -1;
  for (const [l, r] of intervals) {
    if (l > lastEnd) { count++; lastEnd = r; }
  }
  return count >= k;
};
