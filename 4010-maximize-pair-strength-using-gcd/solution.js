// strength = (a/g)*(b/g). Brute force all pairs with fast gcd. O(n^2 log V)
/**
 * @param {number[]} nums
 * @return {number}
 */
var maxPairStrength = function (nums) {
  const gcd = (a, b) => {
    while (b) { const t = a % b; a = b; b = t; }
    return a;
  };
  const n = nums.length;
  let best = 0;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const g = gcd(nums[i], nums[j]);
      const s = (nums[i] / g) * (nums[j] / g);
      if (s > best) best = s;
    }
  }
  return best;
};
