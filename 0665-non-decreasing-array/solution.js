/**
 * @param {number[]} nums
 * @return {boolean}
 */
var checkPossibility = function(nums) {
    let count = 0;
    for (let i = 0; i + 1 < nums.length; i++) {
        if (nums[i] > nums[i + 1]) {
            count++;
            if (count > 1) return false;
            if (i > 0 && nums[i - 1] > nums[i + 1]) {
                nums[i + 1] = nums[i];
            } else {
                nums[i] = nums[i + 1];
            }
        }
    }
    return count <= 1;
};
