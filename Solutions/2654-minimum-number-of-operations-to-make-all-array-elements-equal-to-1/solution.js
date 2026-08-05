// if any 1s: answer = n - ones. Else shortest window with gcd 1 (len L) needs
// (L-1) ops to make one 1, then n-1 ops to spread. If total gcd != 1 -> -1
/**
 * @param {number[]} nums
 * @return {number}
 */
var minOperations = function (nums) {
  const n = nums.length;
  const gcd = (a, b) => { while (b) { [a, b] = [b, a % b]; } return a; };
  const ones = nums.filter(v => v === 1).length;
  if (ones > 0) return n - ones;
  let minLen = Infinity;
  for (let i = 0; i < n; i++) {
    let g = nums[i];
    for (let j = i + 1; j < n; j++) {
      g = gcd(g, nums[j]);
      if (g === 1) { minLen = Math.min(minLen, j - i + 1); break; }
    }
  }
  if (minLen === Infinity) return -1;
  return (minLen - 1) + (n - 1);
};
