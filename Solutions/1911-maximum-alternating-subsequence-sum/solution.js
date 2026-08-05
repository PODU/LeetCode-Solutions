/**
 * @param {number[]} nums
 * @return {number}
 */
var maxAlternatingSum = function(nums) {
    let even = 0, odd = 0; // even = best ending with an added element, odd = with subtracted
    for (const x of nums) {
        const newEven = Math.max(even, odd + x);
        const newOdd = Math.max(odd, even - x);
        even = newEven;
        odd = newOdd;
    }
    return even;
};
