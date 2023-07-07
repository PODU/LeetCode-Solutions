/**
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @return {number}
 */
var makeArrayIncreasing = function(arr1, arr2) {
    const options = [...new Set(arr2)].sort((a, b) => a - b);

    const upperBound = (t) => { // first index with value > t
        let lo = 0, hi = options.length;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (options[mid] <= t) lo = mid + 1; else hi = mid;
        }
        return lo;
    };

    let dp = new Map([[-Infinity, 0]]);
    for (const value of arr1) {
        const next = new Map();
        const consider = (key, ops) => {
            if (!next.has(key) || next.get(key) > ops) next.set(key, ops);
        };
        for (const [last, ops] of dp) {
            if (value > last) consider(value, ops);
            const idx = upperBound(last);
            if (idx < options.length) consider(options[idx], ops + 1);
        }
        if (next.size === 0) return -1;
        dp = next;
    }
    return Math.min(...dp.values());
};
