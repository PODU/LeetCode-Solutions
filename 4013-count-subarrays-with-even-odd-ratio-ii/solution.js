// weight even -> +b, odd -> -a; valid iff subarray weight sum <= 0 (all-even
// subarrays have positive sum, so y >= 1 is implied). Count pairs l < r with
// P[r] <= P[l] over prefix sums using a BIT on compressed values. O(n log n)
/**
 * @param {number[]} nums
 * @param {number} a
 * @param {number} b
 * @return {number}
 */
var countRatioSubarrays = function (nums, a, b) {
  const n = nums.length;
  const P = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) P[i + 1] = P[i] + (nums[i] % 2 === 0 ? b : -a);
  const sorted = Float64Array.from(P).sort();
  const rank = (v) => {
    let lo = 0, hi = sorted.length - 1, ans = 0;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (sorted[mid] <= v) { ans = mid + 1; lo = mid + 1; }
      else hi = mid - 1;
    }
    return ans; // 1-based rank of last element <= v
  };
  const size = n + 2;
  const bit = new Float64Array(size + 1);
  const add = (i) => { for (; i <= size; i += i & -i) bit[i]++; };
  const query = (i) => { let s = 0; for (; i > 0; i -= i & -i) s += bit[i]; return s; };
  let count = 0;
  for (let r = 0; r <= n; r++) {
    const k = rank(P[r]);
    if (r > 0) count += query(size) - query(k - 1) - 0; // previous P[l] >= P[r]
    add(k);
  }
  return count;
};
