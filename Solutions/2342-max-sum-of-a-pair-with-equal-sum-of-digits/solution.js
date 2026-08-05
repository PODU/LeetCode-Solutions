/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumSum = function(nums) {
    const best = new Map(); // digitSum -> largest value seen
    let ans = -1;
    for (const x of nums) {
        let s = 0, t = x;
        while (t > 0) { s += t % 10; t = (t / 10) | 0; }
        if (best.has(s)) {
            ans = Math.max(ans, best.get(s) + x);
            if (x > best.get(s)) best.set(s, x);
        } else {
            best.set(s, x);
        }
    }
    return ans;
};
