/**
 * @param {number[]} nums
 * @return {number}
 */
var findMaximumXOR = function(nums) {
    let max = 0;
    let mask = 0;
    for (let bit = 30; bit >= 0; bit--) {
        mask |= (1 << bit);
        const candidate = max | (1 << bit);
        const prefixes = new Set();
        for (const num of nums) prefixes.add(num & mask);
        let found = false;
        for (const p of prefixes) {
            if (prefixes.has(candidate ^ p)) {
                found = true;
                break;
            }
        }
        if (found) max = candidate;
    }
    return max;
};
