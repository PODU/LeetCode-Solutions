// the operation must apply somewhere -> turn the last 'a' into 'z'. O(n)
/**
 * @param {string} s
 * @return {string}
 */
var smallestString = function (s) {
  const a = [...s];
  const n = a.length;
  let i = 0;
  while (i < n && a[i] === 'a') i++;
  if (i === n) { a[n - 1] = 'z'; return a.join(''); }
  while (i < n && a[i] !== 'a') {
    a[i] = String.fromCharCode(a[i].charCodeAt(0) - 1);
    i++;
  }
  return a.join('');
};
