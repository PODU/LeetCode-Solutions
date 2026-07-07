// reachable configs are rotations of the array or of its reverse, so the
// array must match A[i]=(i+s)%n (asc) or A[i]=(s-i)%n (desc), else -1
// rotate: asc s->s+1, desc s->s-1. Reverse: asc s -> desc s-1, desc s -> asc s+1
// target asc s=0; try both interpretations, closed-form over reverse counts. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var minOperations = function (nums) {
  const n = nums.length;
  if (n === 1) return 0;
  // asc check: s = nums[0]
  let asc = true;
  for (let i = 1; i < n && asc; i++) {
    if (nums[i] !== (nums[i - 1] + 1) % n) asc = false;
  }
  let desc = true;
  for (let i = 1; i < n && desc; i++) {
    if (nums[i] !== (nums[i - 1] - 1 + n) % n) desc = false;
  }
  let best = Infinity;
  if (asc) {
    const s0 = nums[0];
    // rotations only: t = (n - s0) % n
    best = Math.min(best, (n - s0) % n);
    best = Math.min(best, (s0 % n) + 2);
  }
  if (desc) {
    const s0 = nums[0];
    best = Math.min(best, 1 + ((n - s0 - 1) % n + n) % n);
    best = Math.min(best, (((s0 + 1) % n) + n) % n + 1);
  }
  return best === Infinity ? -1 : best;
};
