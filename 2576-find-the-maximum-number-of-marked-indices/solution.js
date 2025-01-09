/**
 * @param {number[]} nums
 * @return {number}
 */
// sort ascending. To maximize marked pairs, pair small values from the first half with
var maxNumOfMarkedIndices = function(nums) {
    nums.sort((a, b) => a - b);
    const n = nums.length;
    let i = 0, pairs = 0;
    for (let j = Math.ceil(n / 2); j < n; j++) {
        if (2 * nums[i] <= nums[j]) { i++; pairs++; }
    }
    return pairs * 2;
};
