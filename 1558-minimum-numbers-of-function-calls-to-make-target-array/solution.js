/**
 * @param {number[]} nums
 * @return {number}
 */
var minOperations = function(nums) {
    let increments = 0, maxDoublings = 0;
    for (let x of nums) {
        let doublings = 0;
        while (x > 0) {
            if (x & 1) increments++;
            x >>= 1;
            if (x > 0) doublings++;
        }
        if (doublings > maxDoublings) maxDoublings = doublings;
    }
    return increments + maxDoublings;
};
