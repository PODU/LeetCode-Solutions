// each '?' the currently least-frequent letter. The resulting multiset of chosen
// them into the '?' positions left to right. O(|s| * 26)
/**
 * @param {string} s
 * @return {string}
 */
var minimizeStringValue = function (s) {
  const cnt = new Array(26).fill(0);
  let q = 0;
  for (const ch of s) { if (ch === '?') q++; else cnt[ch.charCodeAt(0) - 97]++; }
  const f = cnt.slice(), chosen = [];
  for (let t = 0; t < q; t++) {
    let mi = 0;
    for (let c = 1; c < 26; c++) if (f[c] < f[mi]) mi = c;
    chosen.push(mi); f[mi]++;
  }
  chosen.sort((a, b) => a - b);
  const res = [...s];
  let pi = 0;
  for (let i = 0; i < res.length; i++) if (res[i] === '?') res[i] = String.fromCharCode(97 + chosen[pi++]);
  return res.join('');
};
