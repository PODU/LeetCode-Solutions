/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var numberOfSubarrays = function(nums, k) {
    const seen = new Map([[0, 1]]); // odd count -> prefixes
    let odds = 0;
    let total = 0;
    for (const v of nums) {
        if (v % 2 === 1) odds++;
        total += seen.get(odds - k) || 0;
        seen.set(odds, (seen.get(odds) || 0) + 1);
    }
    return total;
};
