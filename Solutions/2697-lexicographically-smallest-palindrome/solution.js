// for each mirror pair, set both to the smaller letter (min ops + lex smallest). O(n)
/**
 * @param {string} s
 * @return {string}
 */
var makeSmallestPalindrome = function (s) {
  const a = [...s];
  let i = 0, j = a.length - 1;
  while (i < j) {
    if (a[i] !== a[j]) {
      const m = a[i] < a[j] ? a[i] : a[j];
      a[i] = m;
      a[j] = m;
    }
    i++;
    j--;
  }
  return a.join('');
};
