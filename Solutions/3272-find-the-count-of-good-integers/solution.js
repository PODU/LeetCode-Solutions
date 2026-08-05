// divisible by k and has no leading zero. Two numbers with the same multiset are either
// admits such a palindrome, and if so add the number of n-digit integers (no leading
// zero) having that multiset. Each good integer is counted once (one multiset each)
/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var countGoodIntegers = function (n, k) {
  const fact = [1];
  for (let i = 1; i <= n; i++) fact[i] = fact[i - 1] * i;
  const pow10 = new Array(n);
  pow10[0] = 1 % k;
  for (let i = 1; i < n; i++) pow10[i] = (pow10[i - 1] * 10) % k;

  const half = n >> 1; // positions on each side
  const oddN = n & 1;
  let ans = 0;

  // number of n-digit numbers (no leading zero) with digit counts cnt
  const countNumbers = (cnt) => {
    let total = fact[n];
    for (let d = 0; d <= 9; d++) total /= fact[cnt[d]];
    let lead = 0;
    if (cnt[0] > 0) {
      lead = fact[n - 1];
      lead /= fact[cnt[0] - 1];
      for (let d = 1; d <= 9; d++) lead /= fact[cnt[d]];
    }
    return total - lead;
  };

  // does multiset cnt admit a k-palindrome (no leading zero)?
  const admits = (cnt) => {
    let odd = 0, mid = -1;
    for (let d = 0; d <= 9; d++) if (cnt[d] & 1) { odd++; mid = d; }
    if (oddN ? odd !== 1 : odd !== 0) return false;
    // half multiset
    const hc = new Int8Array(10);
    for (let d = 0; d <= 9; d++) hc[d] = cnt[d] >> 1;
    const arr = new Int8Array(half);
    let found = false;
    const dfs = (pos) => {
      if (found) return;
      if (pos === half) {
        if (half > 0) { if (arr[0] === 0) return; }
        else { if (mid === 0) return; } // n == 1, the lone middle digit
        let rem = 0;
        // positions: 0..half-1 = arr, [mid], half..n-1 = reverse(arr)
        for (let p = 0; p < half; p++) {
          const dig = arr[p];
          rem = (rem + dig * pow10[n - 1 - p]) % k; // left copy
          rem = (rem + dig * pow10[p]) % k; // mirrored right copy
        }
        if (oddN) rem = (rem + mid * pow10[half]) % k;
        if (rem === 0) found = true;
        return;
      }
      for (let d = 0; d <= 9; d++) {
        if (hc[d] === 0) continue;
        hc[d]--; arr[pos] = d;
        dfs(pos + 1);
        hc[d]++;
        if (found) return;
      }
    };
    dfs(0);
    return found;
  };

  const cnt = new Int8Array(10);
  const rec = (d, left) => {
    if (d === 9) {
      cnt[9] = left;
      if (admits(cnt)) ans += countNumbers(cnt);
      cnt[9] = 0;
      return;
    }
    for (let c = 0; c <= left; c++) {
      cnt[d] = c;
      rec(d + 1, left - c);
    }
    cnt[d] = 0;
  };
  rec(0, n);
  return ans;
};
