// one pass over j, maintaining the indices of prefix min and max among positions
// <= j - indexDifference; compare extremes against nums[j]. O(n)
/**
 * @param {number[]} nums
 * @param {number} indexDifference
 * @param {number} valueDifference
 * @return {number[]}
 */
var findIndices = function (nums, indexDifference, valueDifference) {
  const n = nums.length;
  let minI = -1, maxI = -1;
  for (let j = indexDifference; j < n; j++) {
    const cand = j - indexDifference;
    if (minI === -1 || nums[cand] < nums[minI]) minI = cand;
    if (maxI === -1 || nums[cand] > nums[maxI]) maxI = cand;
    if (nums[j] - nums[minI] >= valueDifference) return [minI, j];
    if (nums[maxI] - nums[j] >= valueDifference) return [maxI, j];
  }
  return [-1, -1];
};
