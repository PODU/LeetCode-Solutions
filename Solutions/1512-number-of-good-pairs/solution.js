/**
 * @param {number[]} nums
 * @return {number}
 */
var numIdenticalPairs = function(nums) {
    const cnt = new Map();
    let ans = 0;
    for (const x of nums) {
        const c = cnt.get(x) || 0;
        ans += c; // pairs with previous occurrences
        cnt.set(x, c + 1);
    }
    return ans;
};
