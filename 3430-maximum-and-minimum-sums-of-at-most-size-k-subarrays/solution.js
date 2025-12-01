// ties so each subarray is counted at its leftmost maximum (left uses strict >, right uses >=). The
// number of such subarrays of length <= k is a closed-form sum over the allowed left endpoints of
// min(rightLen, l + k - i). Minima are symmetric (strict <, then <=). Accumulate a[i]*count in
// bigInt (the exact total can exceed 2^53 intermediate). O(n) with monotonic stacks
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minMaxSubarraySum = function (nums, k) {
  const n = nums.length;

  const countLen = (lo, i, hi, k) => {
    const A = hi - i + 1; // right length
    let lstart = Math.max(lo, i - k + 1);
    const lend = i;
    if (lstart > lend) return 0;
    // t = largest l with (l - i + k) <= A  ->  l <= A + i - k
    const t = A + i - k;
    let total = 0;
    const midEnd = Math.min(lend, t); // l in [lstart, midEnd]: term = l - i + k (arithmetic)
    if (midEnd >= lstart) {
      const cnt = midEnd - lstart + 1;
      const first = lstart - i + k, last = midEnd - i + k;
      total += (first + last) * cnt / 2;
    }
    const flatStart = Math.max(lstart, t + 1); // l in [flatStart, lend]: term = A
    if (lend >= flatStart) total += A * (lend - flatStart + 1);
    return total;
  };

  const contribute = (loArr, hiArr) => {
    let sum = 0n;
    for (let i = 0; i < n; i++) {
      const c = countLen(loArr[i], i, hiArr[i], k);
      sum += BigInt(nums[i]) * BigInt(c);
    }
    return sum;
  };

  const loMax = new Int32Array(n), hiMax = new Int32Array(n);
  { const st = []; for (let i = 0; i < n; i++) { while (st.length && nums[st[st.length - 1]] <= nums[i]) st.pop(); loMax[i] = st.length ? st[st.length - 1] + 1 : 0; st.push(i); } }
  { const st = []; for (let i = n - 1; i >= 0; i--) { while (st.length && nums[st[st.length - 1]] < nums[i]) st.pop(); hiMax[i] = st.length ? st[st.length - 1] - 1 : n - 1; st.push(i); } }

  const loMin = new Int32Array(n), hiMin = new Int32Array(n);
  { const st = []; for (let i = 0; i < n; i++) { while (st.length && nums[st[st.length - 1]] >= nums[i]) st.pop(); loMin[i] = st.length ? st[st.length - 1] + 1 : 0; st.push(i); } }
  { const st = []; for (let i = n - 1; i >= 0; i--) { while (st.length && nums[st[st.length - 1]] > nums[i]) st.pop(); hiMin[i] = st.length ? st[st.length - 1] - 1 : n - 1; st.push(i); } }

  const total = contribute(loMax, hiMax) + contribute(loMin, hiMin);
  return Number(total);
};
