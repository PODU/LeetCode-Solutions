// increment from the right avoiding palindromes (char != prev1, prev2), then
// greedily fill the suffix with the smallest valid letters. O(n*k)
/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var smallestBeautifulString = function (s, k) {
  const a = [...s].map((c) => c.charCodeAt(0) - 97);
  const n = a.length;
  let i = n - 1;
  while (i >= 0) {
    a[i]++;
    if (a[i] === k) { i--; continue; }
    if ((i >= 1 && a[i] === a[i - 1]) || (i >= 2 && a[i] === a[i - 2])) continue;
    break;
  }
  if (i < 0) return '';
  for (let j = i + 1; j < n; j++) {
    for (let c = 0; c < k; c++) {
      if ((j >= 1 && c === a[j - 1]) || (j >= 2 && c === a[j - 2])) continue;
      a[j] = c;
      break;
    }
  }
  return a.map((x) => String.fromCharCode(97 + x)).join('');
};
