/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var getLengthOfOptimalCompression = function(s, k) {
    const n = s.length;
    const memo = new Map();
    const encLen = c => c >= 100 ? 4 : c >= 10 ? 3 : c >= 2 ? 2 : 1;
    const solve = (i, rem) => {
        if (n - i <= rem) return 0; // delete the rest
        const key = i * 101 + rem;
        const hit = memo.get(key);
        if (hit !== undefined) return hit;
        let best = Infinity;
        if (rem > 0) best = solve(i + 1, rem - 1);
        let count = 0, del = 0;
        for (let j = i; j < n; j++) {
            if (s[j] === s[i]) {
                count++;
                best = Math.min(best, encLen(count) + solve(j + 1, rem - del));
            } else if (++del > rem) break;
        }
        memo.set(key, best);
        return best;
    };
    return solve(0, k);
};
