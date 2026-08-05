/**
 * @param {number[]} nums
 * @return {number}
 */
var minDifference = function(nums) {
    const n = nums.length;
    if (n <= 4) return 0;
    const a = [...nums].sort((x, y) => x - y);
    let ans = Infinity;
    for (let i = 0; i <= 3; i++) {
        ans = Math.min(ans, a[n - 4 + i] - a[i]);
    }
    return ans;
};
