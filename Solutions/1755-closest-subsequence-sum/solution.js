/**
 * @param {number[]} nums
 * @param {number} goal
 * @return {number}
 */
var minAbsDifference = function(nums, goal) {
    const n = nums.length;
    const half = n >> 1;
    const subsetSums = (arr) => {
        const sums = [0];
        for (const x of arr) {
            const len = sums.length;
            for (let i = 0; i < len; i++) sums.push(sums[i] + x);
        }
        return sums;
    };
    const left = subsetSums(nums.slice(0, half));
    const right = subsetSums(nums.slice(half));
    right.sort((a, b) => a - b);

    let best = Infinity;
    for (const s of left) {
        const target = goal - s;
        // binary search closest value in right to target
        let lo = 0, hi = right.length - 1;
        while (lo <= hi) {
            const mid = (lo + hi) >> 1;
            const val = right[mid];
            const diff = Math.abs(s + val - goal);
            if (diff < best) best = diff;
            if (best === 0) return 0;
            if (val < target) lo = mid + 1;
            else if (val > target) hi = mid - 1;
            else break;
        }
    }
    return best;
};
