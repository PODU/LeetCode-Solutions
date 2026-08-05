/**
 * @param {number[]} nums
 * @return {number[]}
 */
// two pointers — i over even indices, j over odd indices. When
var sortArrayByParityII = function(nums) {
    let j = 1;
    for (let i = 0; i < nums.length; i += 2) {
        if (nums[i] % 2 === 1) {
            while (nums[j] % 2 === 1) j += 2;
            const t = nums[i]; nums[i] = nums[j]; nums[j] = t;
        }
    }
    return nums;
};
