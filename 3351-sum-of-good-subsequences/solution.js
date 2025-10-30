// at its last element. Keep cnt[v] = number of good subsequences ending with value v and sumv[v] =
// the total of all their element sums. When we process an element with value v, it extends the
// subsequences ending in v-1 or v+1 (and starts a new length-1 one):
// newCount = 1 + cnt[v-1] + cnt[v+1]
// newSum   = v * newCount + sumv[v-1] + sumv[v+1]   (each extended subsequence gains a v)
// accumulate newSum into the answer, then fold into cnt[v]/sumv[v]. O(n + maxVal), mod 1e9+7
/**
 * @param {number[]} nums
 * @return {number}
 */
var sumOfGoodSubsequences = function (nums) {
  const MOD = 1000000007;
  let maxV = 0;
  for (const v of nums) if (v > maxV) maxV = v;
  const cnt = new Float64Array(maxV + 2);
  const sumv = new Float64Array(maxV + 2);
  let ans = 0;
  for (const v of nums) {
    const cl = v > 0 ? cnt[v - 1] : 0;
    const sl = v > 0 ? sumv[v - 1] : 0;
    const cr = cnt[v + 1];
    const sr = sumv[v + 1];
    const vm = v % MOD;
    const newCount = (1 + cl + cr) % MOD;
    const newSum = ((vm * newCount) % MOD + sl + sr) % MOD;
    ans = (ans + newSum) % MOD;
    cnt[v] = (cnt[v] + newCount) % MOD;
    sumv[v] = (sumv[v] + newSum) % MOD;
  }
  return ans % MOD;
};
