/**
 * @param {number[]} nums
 * @return {number}
 */
var countElements = function(nums) {
    let mn = Infinity, mx = -Infinity;
    for (const x of nums) { if (x < mn) mn = x; if (x > mx) mx = x; }
    let c = 0;
    for (const x of nums) if (x > mn && x < mx) c++;
    return c;
};
