/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
// count map; process values in sorted order — each remaining
var isPossibleDivide = function(nums, k) {
    if (nums.length % k !== 0) return false;
    const counts = new Map();
    for (const v of nums) counts.set(v, (counts.get(v) || 0) + 1);

    const values = [...counts.keys()].sort((a, b) => a - b);
    for (const v of values) {
        const need = counts.get(v);
        if (need === 0) continue;
        for (let x = v; x < v + k; x++) {
            const have = counts.get(x) || 0;
            if (have < need) return false;
            counts.set(x, have - need);
        }
    }
    return true;
};
