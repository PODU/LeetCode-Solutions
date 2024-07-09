/**
 * @param {number[]} nums
 * @return {number[]}
 */
// sort nums. The smallest value must be a `lower` element, and its matching
var recoverArray = function(nums) {
    nums.sort((a, b) => a - b);
    const n = nums.length;
    for (let j = 1; j < n; j++) {
        const twoK = nums[j] - nums[0];
        if (twoK === 0 || twoK % 2 !== 0) continue;
        const cnt = new Map();
        for (const x of nums) cnt.set(x, (cnt.get(x) || 0) + 1);
        const res = [];
        let ok = true;
        for (const x of nums) {
            if ((cnt.get(x) || 0) === 0) continue;
            cnt.set(x, cnt.get(x) - 1);
            const h = x + twoK;
            if ((cnt.get(h) || 0) === 0) { ok = false; break; }
            cnt.set(h, cnt.get(h) - 1);
            res.push(x + twoK / 2);
        }
        if (ok && res.length === n / 2) return res;
    }
    return [];
};
