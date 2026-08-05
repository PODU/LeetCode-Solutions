/**
 * @param {string} s
 * @return {string}
 */
var shortestPalindrome = function(s) {
  const n = s.length;
  if (n === 0) return s;

  const rev = s.split('').reverse().join('');
  const t = s + '#' + rev;
  const m = t.length;

  const fail = new Array(m).fill(0);
  for (let i = 1; i < m; i++) {
    let j = fail[i - 1];
    while (j > 0 && t[i] !== t[j]) j = fail[j - 1];
    if (t[i] === t[j]) j++;
    fail[i] = j;
  }

  const palPrefixLen = fail[m - 1];
  const suffix = s.slice(palPrefixLen); // part not part of palindrome
  return suffix.split('').reverse().join('') + s;  // prepend its reverse
};
