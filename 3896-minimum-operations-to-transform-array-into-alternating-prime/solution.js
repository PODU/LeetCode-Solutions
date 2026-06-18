// sieve to 2e5; even index cost = next prime - v; odd index cost = 0 unless
// prime (then 1, except v=2 which needs 2). O(sieve + n)
var SIEVE200K = (function () {
  const N = 200003;
  const comp = new Uint8Array(N);
  comp[0] = comp[1] = 1;
  for (let i = 2; i * i < N; i++) {
    if (!comp[i]) for (let j = i * i; j < N; j += i) comp[j] = 1;
  }
  return comp;
})();
/**
 * @param {number[]} nums
 * @return {number}
 */
var minOperations = function (nums) {
  const comp = SIEVE200K;
  let ans = 0;
  for (let i = 0; i < nums.length; i++) {
    const v = nums[i];
    if (i % 2 === 0) {
      let t = v < 2 ? 2 : v;
      while (comp[t]) t++;
      ans += t - v;
    } else {
      if (!comp[v] && v >= 2) ans += v === 2 ? 2 : 1;
    }
  }
  return ans;
};
