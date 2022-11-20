/**
 * @param {number[]} nums
 * @return {number[]}
 */
// index-marking in place
var findErrorNums = function(nums) {
    let dup = -1;
    let missing = -1;

    for (const v of nums) {
        const idx = Math.abs(v) - 1;
        if (nums[idx] < 0) {
            dup = Math.abs(v);
        } else {
            nums[idx] = -nums[idx];
        }
    }

    for (let i = 0; i < nums.length; i++) {
        if (nums[i] > 0) {
            missing = i + 1;
            break;
        }
    }

    return [dup, missing];
};
