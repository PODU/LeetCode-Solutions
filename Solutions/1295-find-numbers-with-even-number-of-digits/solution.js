/**
 * @param {number[]} nums
 * @return {number}
 */
var findNumbers = function(nums) {
    let count = 0;
    for (const v of nums) {
        if ((v >= 10 && v <= 99) || (v >= 1000 && v <= 9999) || v === 100000) {
            count++;
        }
    }
    return count;
};
