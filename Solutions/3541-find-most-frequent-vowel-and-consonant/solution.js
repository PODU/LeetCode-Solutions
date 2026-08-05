/**
 * @param {string} s
 * @return {number}
 */
var maxFreqSum = function (s) {
  const cnt = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) cnt[s.charCodeAt(i) - 97]++;
  const isVowel = (c) => c === 0 || c === 4 || c === 8 || c === 14 || c === 20; // a e i o u
  let v = 0, co = 0;
  for (let c = 0; c < 26; c++) {
    if (isVowel(c)) v = Math.max(v, cnt[c]);
    else co = Math.max(co, cnt[c]);
  }
  return v + co;
};
