// removes exactly the letters with maximum frequency. Answer = those letters in
/**
 * @param {string} s
 * @return {string}
 */
var lastNonEmptyString = function (s) {
  const cnt = new Array(26).fill(0), last = new Array(26).fill(-1);
  for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i) - 97; cnt[c]++; last[c] = i; }
  const mx = Math.max(...cnt);
  const idxs = [];
  for (let c = 0; c < 26; c++) if (cnt[c] === mx) idxs.push(last[c]);
  idxs.sort((a, b) => a - b);
  return idxs.map(i => s[i]).join('');
};
