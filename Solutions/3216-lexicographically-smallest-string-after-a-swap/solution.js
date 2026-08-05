/**
 * @param {string} s
 * @return {string}
 */
var getSmallestString = function (s) {
  const a = s.split('');
  for (let i = 0; i + 1 < a.length; i++) {
    if ((+a[i] % 2) === (+a[i + 1] % 2) && a[i] > a[i + 1]) {
      [a[i], a[i + 1]] = [a[i + 1], a[i]];
      break;
    }
  }
  return a.join('');
};
