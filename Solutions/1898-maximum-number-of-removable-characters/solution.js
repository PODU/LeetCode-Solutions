/**
 * @param {string} s
 * @param {string} p
 * @param {number[]} removable
 * @return {number}
 */
// if p stays a subsequence after removing the first k indices, it also
var maximumRemovals = function(s, p, removable) {
    const n = s.length;
    const isSubseq = (k) => {
        const removed = new Uint8Array(n);
        for (let i = 0; i < k; i++) removed[removable[i]] = 1;
        let j = 0;
        for (let i = 0; i < n && j < p.length; i++) {
            if (!removed[i] && s[i] === p[j]) j++;
        }
        return j === p.length;
    };
    let lo = 0, hi = removable.length; // find max k where still subsequence
    while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        if (isSubseq(mid)) lo = mid; else hi = mid - 1;
    }
    return lo;
};
