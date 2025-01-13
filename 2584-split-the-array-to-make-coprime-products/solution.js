/**
 * @param {number[]} nums
 * @return {number}
 */
var findValidSplit = function(nums) {
    const n = nums.length;
    const first = new Map(), last = new Map();
    for (let i = 0; i < n; i++) {
        let x = nums[i];
        for (let p = 2; p * p <= x; p++) {
            if (x % p === 0) {
                if (!first.has(p)) first.set(p, i);
                last.set(p, i);
                while (x % p === 0) x /= p;
            }
        }
        if (x > 1) {
            if (!first.has(x)) first.set(x, i);
            last.set(x, i);
        }
    }
    const maxEndAt = new Array(n).fill(0);
    for (const [p, f] of first) maxEndAt[f] = Math.max(maxEndAt[f], last.get(p));

    let reach = 0;
    for (let i = 0; i < n - 1; i++) {
        reach = Math.max(reach, maxEndAt[i]);
        if (reach === i) return i;
    }
    return -1;
};
