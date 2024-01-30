/**
 * @param {number[]} target
 * @param {number[]} arr
 * @return {number}
 */
var minOperations = function(target, arr) {
    const pos = new Map();
    for (let i = 0; i < target.length; i++) pos.set(target[i], i);
    // tails[k] = smallest possible tail index of an increasing subseq of length k+1
    const tails = [];
    for (const v of arr) {
        if (!pos.has(v)) continue;
        const x = pos.get(v);
        let lo = 0, hi = tails.length;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (tails[mid] < x) lo = mid + 1; else hi = mid;
        }
        tails[lo] = x;
    }
    return target.length - tails.length;
};
