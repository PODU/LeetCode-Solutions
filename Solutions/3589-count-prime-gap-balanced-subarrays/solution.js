// A subarray qualifies if it holds >= 2 primes and (maxPrime - minPrime) <= k. Sieve primes up to
// max(nums). Slide right end r; keep the maximal window [lo, r] whose primes satisfy the gap bound
// bound. A window [l, r] contains >= 2 primes iff l <= p2, where p1, p2 are the two rightmost prime
// indices <= r. So valid left ends are [lo, p2], contributing max(0, p2 - lo + 1). Monotone deques track
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var primeSubarray = function (nums, k) {
  const n = nums.length;
  let mx = 0;
  for (const v of nums) if (v > mx) mx = v;
  const isP = new Uint8Array(mx + 1);
  for (let i = 2; i <= mx; i++) isP[i] = 1;
  for (let i = 2; i * i <= mx; i++) if (isP[i]) for (let j = i * i; j <= mx; j += i) isP[j] = 0;

  const maxdq = new Int32Array(n), mindq = new Int32Array(n);
  let mh = 0, mt = 0, nh = 0, nt = 0; // head/tail for each
  let lo = 0, p1 = -1, p2 = -1;
  let ans = 0;
  for (let r = 0; r < n; r++) {
    const v = nums[r];
    if (v <= mx && isP[v]) {
      while (mt > mh && nums[maxdq[mt - 1]] <= v) mt--;
      maxdq[mt++] = r;
      while (nt > nh && nums[mindq[nt - 1]] >= v) nt--;
      mindq[nt++] = r;
      p2 = p1; p1 = r;
    }
    // shrink while the window's prime gap exceeds k (needs >= 2 primes present)
    while (mt > mh && nt > nh && nums[maxdq[mh]] - nums[mindq[nh]] > k) {
      lo++;
      while (mt > mh && maxdq[mh] < lo) mh++;
      while (nt > nh && mindq[nh] < lo) nh++;
    }
    if (p2 >= lo) ans += p2 - lo + 1;
  }
  return ans;
};
