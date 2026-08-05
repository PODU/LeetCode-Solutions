/**
 * @param {number[]} nums
 * @return {number[]}
 */
var secondGreaterElement = function(nums) {
    const n = nums.length, ans = new Array(n).fill(-1);
    const s1 = [], s2 = [];
    for (let i = 0; i < n; i++) {
        while (s2.length && nums[s2[s2.length - 1]] < nums[i]) ans[s2.pop()] = nums[i];
        const tmp = [];
        while (s1.length && nums[s1[s1.length - 1]] < nums[i]) tmp.push(s1.pop());
        while (tmp.length) s2.push(tmp.pop()); // reverse: keeps s2 decreasing
        s1.push(i);
    }
    return ans;
};
