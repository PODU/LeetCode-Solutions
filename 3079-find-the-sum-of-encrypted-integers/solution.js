// sum over nums. O(sum of digit lengths)
/**
 * @param {number[]} nums
 * @return {number}
 */
var sumOfEncryptedInt = function (nums) {
  let s = 0;
  for (const x of nums) {
    const d = '' + x;
    let mx = 0;
    for (const c of d) mx = Math.max(mx, +c);
    let e = 0;
    for (let i = 0; i < d.length; i++) e = e * 10 + mx;
    s += e;
  }
  return s;
};
