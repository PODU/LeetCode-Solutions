// prod == lcm * gcd. Track prod as a BigInt (it can be huge) and lcm/gcd as small numbers
/**
 * @param {number[]} nums
 * @return {number}
 */
var maxLength = function (nums) {
  const n = nums.length;
  const gcd = (a, b) => { while (b) { const t = a % b; a = b; b = t; } return a; };
  let ans = 1;
  for (let i = 0; i < n; i++) {
    let prod = 1n, g = 0, l = 1;
    for (let j = i; j < n; j++) {
      const v = nums[j];
      prod *= BigInt(v);
      g = g === 0 ? v : gcd(g, v);
      l = l / gcd(l, v) * v;
      if (prod === BigInt(l) * BigInt(g)) { if (j - i + 1 > ans) ans = j - i + 1; }
    }
  }
  return ans;
};
