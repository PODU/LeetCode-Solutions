// plus the fixed middle char. So we need the k-th lexicographically smallest permutation of the
// half-multiset. Build it greedily position by position: for each candidate letter (a..z), count the
// with BigInt and early exit, so each count is cheap. If the total number of arrangements < k, return ""
/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var smallestPalindrome = function (s, k) {
  const cnt = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) cnt[s.charCodeAt(i) - 97]++;
  const half = new Array(26).fill(0);
  let mid = '';
  for (let c = 0; c < 26; c++) {
    if (cnt[c] & 1) mid = String.fromCharCode(97 + c);
    half[c] = cnt[c] >> 1;
  }
  const CAP = k + 1;
  // distinct permutations of the multiset `cnts` (total items), capped at CAP
  const perms = (cnts) => {
    let res = 1, n = 0;
    for (let c = 0; c < 26; c++) {
      for (let j = 1; j <= cnts[c]; j++) {
        n++;
        res = res * n / j; // exact integer at each step
        if (res >= CAP) return CAP;
      }
    }
    return res;
  };
  let total = 0;
  for (let c = 0; c < 26; c++) total += half[c];
  if (perms(half) < k) return '';

  let kk = k;
  let out = '';
  for (let pos = 0; pos < total; pos++) {
    for (let c = 0; c < 26; c++) {
      if (half[c] === 0) continue;
      half[c]--;
      const p = perms(half);
      if (p >= kk) { out += String.fromCharCode(97 + c); break; }
      kk -= p;
      half[c]++;
    }
  }
  return out + mid + out.split('').reverse().join('');
};
