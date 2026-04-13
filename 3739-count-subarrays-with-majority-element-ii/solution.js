// map target -> +1, other -> -1; majority <=> prefix P[j] > P[i] for the
// subarray (i, j]. Count such pairs with a BIT over shifted prefix values
// O(n log n)
/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var countMajoritySubarrays = function (nums, target) {
  const n = nums.length;
  const size = 2 * n + 2;
  const bit = new Float64Array(size + 1);
  const add = i => { for (i++; i <= size; i += i & -i) bit[i]++; };
  const query = i => { let s = 0; for (i++; i > 0; i -= i & -i) s += bit[i]; return s; };
  let ans = 0, P = n; // shift by n so P >= 0
  add(P);
  for (let j = 0; j < n; j++) {
    P += nums[j] === target ? 1 : -1;
    ans += query(P - 1); // earlier prefixes strictly less
    add(P);
  }
  return ans;
};
