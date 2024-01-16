/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
// one-pass hash map: for each value, if its complement k - value is
var maxOperations = function(nums, k) {
    const avail = new Map();
    let ops = 0;
    for (const x of nums) {
        const need = k - x;
        if ((avail.get(need) || 0) > 0) {
            avail.set(need, avail.get(need) - 1);
            ops++;
        } else {
            avail.set(x, (avail.get(x) || 0) + 1);
        }
    }
    return ops;
};
