// prefix xor X and even/odd balance B; subarray works iff both match at the
// endpoints. Map "X,B" -> earliest prefix index. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var maxBalancedSubarray = function (nums) {
  const first = new Map();
  first.set('0,0', 0);
  let X = 0, B = 0, ans = 0;
  for (let i = 0; i < nums.length; i++) {
    X ^= nums[i];
    B += (nums[i] & 1) === 0 ? 1 : -1;
    const key = X + ',' + B;
    if (first.has(key)) {
      const len = i + 1 - first.get(key);
      if (len > ans) ans = len;
    } else first.set(key, i + 1);
  }
  return ans;
};
