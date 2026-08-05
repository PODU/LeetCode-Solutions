// extract non-negatives, rotate left k mod m, refill skipping negatives. O(n)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var rotateElements = function (nums, k) {
  const pos = [];
  for (const v of nums) if (v >= 0) pos.push(v);
  const m = pos.length;
  if (m === 0) return nums;
  const r = k % m;
  const rot = pos.slice(r).concat(pos.slice(0, r));
  const out = nums.slice();
  let j = 0;
  for (let i = 0; i < out.length; i++) if (out[i] >= 0) out[i] = rot[j++];
  return out;
};
