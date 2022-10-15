/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
// reverse String II Reverse the first k of every 2k characters
var reverseStr = function(s, k) {
  const arr = s.split('');
  const n = arr.length;
  for (let i = 0; i < n; i += 2 * k) {
    let lo = i;
    let hi = Math.min(i + k - 1, n - 1);
    while (lo < hi) {
      const tmp = arr[lo];
      arr[lo] = arr[hi];
      arr[hi] = tmp;
      lo++;
      hi--;
    }
  }
  return arr.join('');
};
