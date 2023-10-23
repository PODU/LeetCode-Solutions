/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function(nums) {
    let m1 = 0, m2 = 0;
    for (const v of nums) {
        if (v > m1) { m2 = m1; m1 = v; }
        else if (v > m2) m2 = v;
    }
    return (m1 - 1) * (m2 - 1);
};
