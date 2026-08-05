// fixed total length: maximize lexicographically. Sort segments by the
// classic concat comparator (b+a vs a+b), then fold value with pow2 mod
/**
 * @param {number[]} nums1
 * @param {number[]} nums0
 * @return {number}
 */
var maxValue = function (nums1, nums0) {
  const MOD = 1000000007n;
  const n = nums1.length;
  const segs = new Array(n);
  for (let i = 0; i < n; i++) segs[i] = '1'.repeat(nums1[i]) + '0'.repeat(nums0[i]);
  segs.sort((a, b) => {
    const ab = a + b, ba = b + a;
    return ab === ba ? 0 : (ba > ab ? 1 : -1);
  });
  let val = 0n;
  for (const s of segs) {
    for (let i = 0; i < s.length; i++) {
      val = (val * 2n + (s[i] === '1' ? 1n : 0n)) % MOD;
    }
  }
  return Number(val);
};
