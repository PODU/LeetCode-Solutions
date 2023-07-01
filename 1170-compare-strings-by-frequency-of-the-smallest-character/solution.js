/**
 * @param {string[]} queries
 * @param {string[]} words
 * @return {number[]}
 */
var numSmallerByFrequency = function(queries, words) {
    const f = (s) => {
        let smallest = 'z';
        let count = 0;
        for (const ch of s) {
            if (ch < smallest) {
                smallest = ch;
                count = 1;
            } else if (ch === smallest) {
                count++;
            }
        }
        return count;
    };

    const wf = words.map(f).sort((a, b) => a - b);

    return queries.map(q => {
        const target = f(q);
        let lo = 0, hi = wf.length;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (wf[mid] <= target) lo = mid + 1; else hi = mid;
        }
        return wf.length - lo;
    });
};
