/**
 * @param {number[]} nums
 * @return {number}
 */
var waysToMakeFair = function(nums) {
    const n = nums.length;
    let evenSum = 0, oddSum = 0;
    for (let i = 0; i < n; i++) (i % 2 === 0 ? evenSum += nums[i] : oddSum += nums[i]);
    let preEven = 0, preOdd = 0, count = 0;
    for (let i = 0; i < n; i++) {
        const isEven = i % 2 === 0;
        const sufEven = evenSum - preEven - (isEven ? nums[i] : 0);
        const sufOdd = oddSum - preOdd - (isEven ? 0 : nums[i]);
        if (preEven + sufOdd === preOdd + sufEven) count++;
        if (isEven) preEven += nums[i]; else preOdd += nums[i];
    }
    return count;
};
