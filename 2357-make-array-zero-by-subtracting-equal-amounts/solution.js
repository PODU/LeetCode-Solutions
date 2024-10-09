/**
 * @param {number[]} nums
 * @return {number}
 */
// each operation eliminates one distinct non-zero value (subtracting the current
var minimumOperations = function(nums) {
    const s = new Set();
    for (const x of nums) if (x > 0) s.add(x);
    return s.size;
};
