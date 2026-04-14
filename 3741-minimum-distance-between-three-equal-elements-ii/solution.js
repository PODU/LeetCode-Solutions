// for i<j<k the distance is 2*(k-i), so take 3 consecutive occurrences per
// value. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumDistance = function (nums) {
  const pos = new Map();
  let best = Infinity;
  for (let i = 0; i < nums.length; i++) {
    const v = nums[i];
    if (!pos.has(v)) pos.set(v, []);
    const arr = pos.get(v);
    arr.push(i);
    const m = arr.length;
    if (m >= 3) best = Math.min(best, 2 * (arr[m - 1] - arr[m - 3]));
  }
  return best === Infinity ? -1 : best;
};
