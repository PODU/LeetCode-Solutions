/**
 * @param {number[]} nums
 * @return {number}
 */
// directly simulate: repeatedly collapse the array in place, replacing it
var triangularSum = function(nums) {
    const a = nums.slice();
    for (let n = a.length; n > 1; n--) {
        for (let i = 0; i < n - 1; i++) a[i] = (a[i] + a[i + 1]) % 10;
    }
    return a[0];
};
