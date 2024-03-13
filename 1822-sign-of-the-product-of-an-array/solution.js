/**
 * @param {number[]} nums
 * @return {number}
 */
var arraySign = function(nums) {
    let negatives = 0;
    for (const x of nums) {
        if (x === 0) return 0;
        if (x < 0) negatives++;
    }
    return negatives % 2 === 0 ? 1 : -1;
};
