// smallest palindrome, put half of each letter's count into the first half in ascending order, mirror
// it for the second half, and place the single odd-count letter (if any) in the middle
/**
 * @param {string} s
 * @return {string}
 */
var smallestPalindrome = function (s) {
  const cnt = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) cnt[s.charCodeAt(i) - 97]++;
  let half = '', mid = '';
  for (let c = 0; c < 26; c++) {
    if (cnt[c] & 1) mid = String.fromCharCode(97 + c);
    half += String.fromCharCode(97 + c).repeat(cnt[c] >> 1);
  }
  return half + mid + half.split('').reverse().join('');
};
