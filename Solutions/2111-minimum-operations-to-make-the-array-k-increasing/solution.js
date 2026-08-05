/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
var kIncreasing = function(arr, k) {
    const n = arr.length;
    const lnds = (seq) => {
        const tails = [];
        for (const x of seq) {
            let lo = 0, hi = tails.length;
            while (lo < hi) { const m = (lo + hi) >> 1; if (tails[m] <= x) lo = m + 1; else hi = m; }
            tails[lo] = x;
        }
        return tails.length;
    };
    let ops = 0;
    for (let r = 0; r < k; r++) {
        const seq = [];
        for (let i = r; i < n; i += k) seq.push(arr[i]);
        ops += seq.length - lnds(seq);
    }
    return ops;
};
