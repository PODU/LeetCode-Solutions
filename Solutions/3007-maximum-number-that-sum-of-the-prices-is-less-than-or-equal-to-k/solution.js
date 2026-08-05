// that are multiples of x. Equivalently, for each such bit position p, count how
// many of [1..num] have that bit set, and sum. Binary search the largest num
// with accumulated(num) <= k. BigInt throughout. O(log^2)
/**
 * @param {number} k
 * @param {number} x
 * @return {number}
 */
var findMaximumNumber = function (k, x) {
  const K = BigInt(k), X = BigInt(x);
  const bitCount = (num, b) => {
    const block = 1n << (b + 1n);
    const half = 1n << b;
    const full = (num + 1n) / block;
    let cnt = full * half;
    const r = (num + 1n) % block;
    if (r > half) cnt += r - half;
    return cnt;
  };
  const acc = (num) => {
    if (num <= 0n) return 0n;
    let total = 0n;
    for (let p = X; (1n << (p - 1n)) <= num; p += X) {
      total += bitCount(num, p - 1n);
    }
    return total;
  };
  let lo = 1n, hi = 1n;
  while (acc(hi) <= K) hi <<= 1n;
  // largest num with acc(num) <= K in [lo, hi)
  let ans = 0n;
  lo = 1n;
  let h = hi;
  while (lo <= h) {
    const mid = (lo + h) >> 1n;
    if (acc(mid) <= K) { ans = mid; lo = mid + 1n; }
    else h = mid - 1n;
  }
  return Number(ans);
};
