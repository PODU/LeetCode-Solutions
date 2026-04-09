// sorted array: multi-run windows (spanning >= 2 value runs) are unique as
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var numGoodSubarrays = function (nums, k) {
  const n = nums.length;
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  // all windows with sum divisible by k
  const cnt = new Map();
  cnt.set(0, 1);
  let pref = 0, total = 0;
  for (let i = 0; i < n; i++) {
    pref = (pref + (nums[i] % k)) % k;
    const c = cnt.get(pref) || 0;
    total += c;
    cnt.set(pref, c + 1);
  }
  // single-run corrections
  let i = 0;
  while (i < n) {
    let j = i;
    while (j < n && nums[j] === nums[i]) j++;
    const c = j - i;
    const vm = nums[i] % k;
    const g = vm === 0 ? 1 : k / gcd(vm, k);
    const t = Math.floor(c / g); // valid lengths: g, 2g, ..., tg
    const positions = t * (c + 1) - g * t * (t + 1) / 2;
    total -= positions;
    total += t;
    i = j;
  }
  return total;
};
