/**
 * @param {number[]} nums
 * @param {number} left
 * @param {number} right
 * @return {number}
 */
// count subarrays whose maximum lies in [left, right]
var numSubarrayBoundedMax = function(nums, left, right) {
    const countAtMost = (bound) => {
        let count = 0;
        let run = 0;
        for (const x of nums) {
            if (x <= bound) run++;
            else run = 0;
            count += run;
        }
        return count;
    };

    return countAtMost(right) - countAtMost(left - 1);
};
