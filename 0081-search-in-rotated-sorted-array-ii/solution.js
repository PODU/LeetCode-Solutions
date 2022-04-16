/**
 * @param {number[]} nums
 * @param {number} target
 * @return {boolean}
 */
var search = function(nums, target) {
    let lo = 0;
    let hi = nums.length - 1;

    while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        if (nums[mid] === target) return true;

        if (nums[lo] === nums[mid] && nums[mid] === nums[hi]) {
            lo++;
            hi--;
        } else if (nums[lo] <= nums[mid]) {
            // left half is sorted
            if (nums[lo] <= target && target < nums[mid]) {
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        } else {
            // right half is sorted
            if (nums[mid] < target && target <= nums[hi]) {
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
    }

    return false;
};
