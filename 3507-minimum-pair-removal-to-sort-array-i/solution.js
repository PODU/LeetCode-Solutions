// simulate: while not non-decreasing, replace the leftmost adjacent pair with the minimum sum by their
// sum, counting operations. n <= 50 so O(n^2) simulation is fine
/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumPairRemoval = function (nums) {
  const a = nums.slice();
  const sorted = (arr) => { for (let i = 1; i < arr.length; i++) if (arr[i] < arr[i - 1]) return false; return true; };
  let ops = 0;
  while (!sorted(a)) {
    let best = Infinity, bi = -1;
    for (let i = 0; i + 1 < a.length; i++) { const s = a[i] + a[i + 1]; if (s < best) { best = s; bi = i; } }
    a[bi] = a[bi] + a[bi + 1];
    a.splice(bi + 1, 1);
    ops++;
  }
  return ops;
};
