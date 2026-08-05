/**
 * @param {number[]} nums
 * @return {number}
 */
var countBeautifulPairs = function (nums) {
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const firstDigit = (x) => { while (x >= 10) x = Math.floor(x / 10); return x; };
  const n = nums.length;
  let count = 0;
  for (let i = 0; i < n; i++)
    for (let j = i + 1; j < n; j++)
      if (gcd(firstDigit(nums[i]), nums[j] % 10) === 1) count++;
  return count;
};
