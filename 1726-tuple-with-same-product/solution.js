/**
 * @param {number[]} nums
 * @return {number}
 */
// count how many unordered pairs {a,b} share each product a*b. If a
var tupleSameProduct = function(nums) {
    const cnt = new Map();
    const n = nums.length;
    let ans = 0;
    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            const p = nums[i] * nums[j];
            const c = cnt.get(p) || 0;
            ans += 8 * c; // pair up with each existing pair of same product
            cnt.set(p, c + 1);
        }
    }
    return ans;
};
