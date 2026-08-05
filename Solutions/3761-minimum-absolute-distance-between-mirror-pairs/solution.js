// sweep j keeping last index by key rev(nums[i]); lookup nums[j]. O(n * digits)
/**
 * @param {number[]} nums
 * @return {number}
 */
var minMirrorPairDistance = function (nums) {
  const rev = x => Number(String(x).split('').reverse().join(''));
  const last = new Map();
  let best = Infinity;
  for (let j = 0; j < nums.length; j++) {
    const v = nums[j];
    if (last.has(v)) best = Math.min(best, j - last.get(v));
    last.set(rev(v), j);
  }
  return best === Infinity ? -1 : best;
};
