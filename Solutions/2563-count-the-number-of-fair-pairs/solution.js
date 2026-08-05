/**
 * @param {number[]} nums
 * @param {number} lower
 * @param {number} upper
 * @return {number}
 */
// count pairs with sum <= x via sorting and a two-pointer sweep, then the number of fair
var countFairPairs = function(nums, lower, upper) {
    nums.sort((a, b) => a - b);
    const countLE = (x) => {
        let lo = 0, hi = nums.length - 1, cnt = 0;
        while (lo < hi) {
            if (nums[lo] + nums[hi] <= x) { cnt += hi - lo; lo++; }
            else hi--;
        }
        return cnt;
    };
    return countLE(upper) - countLE(lower - 1);
};
