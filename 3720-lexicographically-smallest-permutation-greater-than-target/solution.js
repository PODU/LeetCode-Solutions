// longest matchable prefix of target wins: walk i keeping multiset after
// remains. Answer = target[0..i-1] + that char + rest ascending. O(26n)
/**
 * @param {string} s
 * @param {string} target
 * @return {string}
 */
var lexGreaterPermutation = function (s, target) {
  const n = s.length;
  const cnt = new Int32Array(26);
  for (let i = 0; i < n; i++) cnt[s.charCodeAt(i) - 97]++;
  let best = -1, bestChar = -1;
  for (let i = 0; i < n; i++) {
    const t = target.charCodeAt(i) - 97;
    for (let c = t + 1; c < 26; c++) {
      if (cnt[c] > 0) { best = i; bestChar = c; break; }
    }
    if (cnt[t] === 0) break;
    cnt[t]--;
  }
  if (best === -1) return '';
  cnt.fill(0);
  for (let i = 0; i < n; i++) cnt[s.charCodeAt(i) - 97]++;
  for (let i = 0; i < best; i++) cnt[target.charCodeAt(i) - 97]--;
  cnt[bestChar]--;
  let res = target.slice(0, best) + String.fromCharCode(97 + bestChar);
  for (let c = 0; c < 26; c++) if (cnt[c] > 0) res += String.fromCharCode(97 + c).repeat(cnt[c]);
  return res;
};
