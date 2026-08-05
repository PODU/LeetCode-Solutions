/**
 * @param {number[]} nums
 * @return {number}
 */
// two pointers from both ends. Each step concatenates the first and last values (append
var findTheArrayConcVal = function(nums) {
    let i = 0, j = nums.length - 1, total = 0;
    while (i < j) {
        total += Number('' + nums[i] + nums[j]);
        i++; j--;
    }
    if (i === j) total += nums[i];
    return total;
};
