/**
 * @param {number[]} position
 * @param {number} m
 * @return {number}
 */
// binary search the minimum gap; greedy feasibility places balls
var maxDistance = function(position, m) {
    const p = [...position].sort((a, b) => a - b);
    const n = p.length;
    const canPlace = gap => {
        let count = 1, last = p[0];
        for (let i = 1; i < n; i++) {
            if (p[i] - last >= gap) {
                count++;
                last = p[i];
                if (count >= m) return true;
            }
        }
        return false;
    };
    let lo = 1, hi = p[n - 1] - p[0];
    while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        if (canPlace(mid)) lo = mid; else hi = mid - 1;
    }
    return lo;
};
