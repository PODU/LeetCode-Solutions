// factor score = GCD * LCM. Try the full array and each single removal, using prefix/suffix
// GCD and LCM so each candidate is O(1). Values <= 30, n <= 100, so LCM stays under 2^53
/**
 * @param {number[]} nums
 * @return {number}
 */
var maxScore = function (nums) {
  const n = nums.length;
  const gcd = (a, b) => { while (b) { [a, b] = [b, a % b]; } return a; };
  const lcm = (a, b) => a === 0 ? b : b === 0 ? a : a / gcd(a, b) * b;
  if (n === 1) return nums[0] * nums[0];
  const pg = new Array(n), pl = new Array(n), sg = new Array(n), sl = new Array(n);
  for (let i = 0; i < n; i++) { pg[i] = i ? gcd(pg[i - 1], nums[i]) : nums[i]; pl[i] = i ? lcm(pl[i - 1], nums[i]) : nums[i]; }
  for (let i = n - 1; i >= 0; i--) { sg[i] = i < n - 1 ? gcd(sg[i + 1], nums[i]) : nums[i]; sl[i] = i < n - 1 ? lcm(sl[i + 1], nums[i]) : nums[i]; }
  let ans = pg[n - 1] * pl[n - 1]; // remove nothing
  for (let i = 0; i < n; i++) {
    let g, l;
    if (i === 0) { g = sg[1]; l = sl[1]; }
    else if (i === n - 1) { g = pg[n - 2]; l = pl[n - 2]; }
    else { g = gcd(pg[i - 1], sg[i + 1]); l = lcm(pl[i - 1], sl[i + 1]); }
    const score = g * l;
    if (score > ans) ans = score;
  }
  return ans;
};
