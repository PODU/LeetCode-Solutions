// all values are positive, so per center the maximal palindromic radius has
// the maximal sum: Manacher over the array (numeric equality) + prefix sums
// O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var getSum = function (nums) {
  const n = nums.length;
  // manacher on transformed array with separators: length 2n+1
  const m = 2 * n + 1;
  const rad = new Int32Array(m);
  const at = (i) => (i % 2 === 1 ? nums[(i - 1) >> 1] : NaN); // separators never equal
  const eq = (a, b) => {
    const oa = a % 2, ob = b % 2;
    if (oa !== ob) return false;
    if (oa === 0) return true; // separator vs separator
    return nums[(a - 1) >> 1] === nums[(b - 1) >> 1];
  };
  let c = 0, r = 0;
  for (let i = 0; i < m; i++) {
    let k = i < r ? Math.min(rad[2 * c - i], r - i) : 0;
    while (i - k - 1 >= 0 && i + k + 1 < m && eq(i - k - 1, i + k + 1)) k++;
    rad[i] = k;
    if (i + k > r) { r = i + k; c = i; }
  }
  const pref = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) pref[i + 1] = pref[i] + nums[i];
  let ans = -Infinity;
  for (let i = 0; i < m; i++) {
    // palindrome in transformed coords [i-rad, i+rad] maps to nums[l..rr]
    const l = (i - rad[i]) >> 1;
    const rr = ((i + rad[i]) >> 1) - 1;
    if (rr < l) continue;
    const s = pref[rr + 1] - pref[l];
    if (s > ans) ans = s;
  }
  return ans;
};
