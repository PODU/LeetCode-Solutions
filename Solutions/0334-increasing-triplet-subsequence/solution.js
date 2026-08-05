/**
 * @param {number[]} nums
 * @return {boolean}
 */
// track the smallest (first) and second-smallest (second) values seen so far
var increasingTriplet = function(nums) {
    let first = Infinity;
    let second = Infinity;
    for (const n of nums) {
        if (n <= first) {
            first = n;
        } else if (n <= second) {
            second = n;
        } else {
            return true;
        }
    }
    return false;
};
