// k works iff every k-block is a cyclic rotation of the matching segment of
// the globally sorted array: at most one cyclic descent, and the rotation
// starting after it must equal the sorted slice. O(n * d(n))
/**
 * @param {number[]} nums
 * @return {number}
 */
var sortableIntegers = function (nums) {
  const n = nums.length;
  const sorted = nums.slice().sort((a, b) => a - b);
  let ans = 0;
  for (let k = 1; k <= n; k++) {
    if (n % k !== 0) continue;
    let ok = true;
    for (let s = 0; s < n && ok; s += k) {
      // find cyclic descents within block [s, s+k)
      let desc = -1, cnt = 0;
      for (let i = 0; i < k; i++) {
        const a = nums[s + i], b = nums[s + ((i + 1) % k)];
        if (a > b) { cnt++; desc = i; }
      }
      if (cnt >= 2) { ok = false; break; }
      const start = cnt === 0 ? 0 : (desc + 1) % k;
      for (let i = 0; i < k; i++) {
        if (nums[s + ((start + i) % k)] !== sorted[s + i]) { ok = false; break; }
      }
    }
    if (ok) ans += k;
  }
  return ans;
};
