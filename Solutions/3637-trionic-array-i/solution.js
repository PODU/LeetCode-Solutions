// over p and q is fine
/**
 * @param {number[]} nums
 * @return {boolean}
 */
var isTrionic = function (nums) {
  const n = nums.length;
  const inc = (a, b) => { for (let i = a; i < b; i++) if (!(nums[i] < nums[i + 1])) return false; return true; };
  const dec = (a, b) => { for (let i = a; i < b; i++) if (!(nums[i] > nums[i + 1])) return false; return true; };
  for (let p = 1; p <= n - 3; p++) {
    if (!inc(0, p)) continue;
    for (let q = p + 1; q <= n - 2; q++) {
      if (dec(p, q) && inc(q, n - 1)) return true;
    }
  }
  return false;
};
