/**
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @return {number}
 */
var longestCommonPrefix = function (arr1, arr2) {
  const set = new Set();
  for (const x of arr1) {
    const s = '' + x;
    for (let i = 1; i <= s.length; i++) set.add(s.slice(0, i));
  }
  let ans = 0;
  for (const y of arr2) {
    const s = '' + y;
    for (let i = 1; i <= s.length; i++) {
      if (set.has(s.slice(0, i))) { if (i > ans) ans = i; }
      else break;
    }
  }
  return ans;
};
