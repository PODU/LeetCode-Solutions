/**
 * @param {number[]} nums
 * @return {number}
 */
var sumOfBeauties = function(nums) {
    const n = nums.length;
    const leftMax = new Array(n);
    leftMax[0] = nums[0];
    for (let i = 1; i < n; i++) leftMax[i] = Math.max(leftMax[i - 1], nums[i]);
    const rightMin = new Array(n);
    rightMin[n - 1] = nums[n - 1];
    for (let i = n - 2; i >= 0; i--) rightMin[i] = Math.min(rightMin[i + 1], nums[i]);
    let sum = 0;
    for (let i = 1; i < n - 1; i++) {
        if (leftMax[i - 1] < nums[i] && nums[i] < rightMin[i + 1]) sum += 2;
        else if (nums[i - 1] < nums[i] && nums[i] < nums[i + 1]) sum += 1;
    }
    return sum;
};
