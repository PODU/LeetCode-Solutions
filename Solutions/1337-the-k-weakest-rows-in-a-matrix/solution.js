/**
 * @param {number[][]} mat
 * @param {number} k
 * @return {number[]}
 */
var kWeakestRows = function(mat, k) {
    const soldiers = mat.map((row) => {
        let lo = 0, hi = row.length;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (row[mid] === 1) lo = mid + 1; else hi = mid;
        }
        return lo;
    });

    return Array.from({ length: mat.length }, (_, i) => i)
        .sort((a, b) => soldiers[a] - soldiers[b] || a - b)
        .slice(0, k);
};
