// span of subarrays where nums[i] is the chosen element: (i-left)*(right-i). Spend
// k on the largest values first, using fast modpow. O(n log n)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maximumScore = function (nums, k) {
  const MOD = 1000000007n;
  const n = nums.length;
  const primeScore = (x) => {
    let c = 0;
    for (let d = 2; d * d <= x; d++) if (x % d === 0) { c++; while (x % d === 0) x = Math.floor(x / d); }
    if (x > 1) c++;
    return c;
  };
  const ps = nums.map(primeScore);
  const left = new Array(n).fill(-1);
  const right = new Array(n).fill(n);
  const st = [];
  for (let i = 0; i < n; i++) {
    while (st.length && ps[st[st.length - 1]] < ps[i]) st.pop();
    left[i] = st.length ? st[st.length - 1] : -1;
    st.push(i);
  }
  st.length = 0;
  for (let i = n - 1; i >= 0; i--) {
    while (st.length && ps[st[st.length - 1]] <= ps[i]) st.pop();
    right[i] = st.length ? st[st.length - 1] : n;
    st.push(i);
  }
  const idx = [...Array(n).keys()].sort((a, b) => nums[b] - nums[a]);
  const modpow = (b, e) => { b %= MOD; let r = 1n; while (e > 0n) { if (e & 1n) r = r * b % MOD; b = b * b % MOD; e >>= 1n; } return r; };
  let score = 1n, rem = k;
  for (const i of idx) {
    if (rem <= 0) break;
    const cnt = (i - left[i]) * (right[i] - i);
    const use = Math.min(cnt, rem);
    score = score * modpow(BigInt(nums[i]), BigInt(use)) % MOD;
    rem -= use;
  }
  return Number(score);
};
