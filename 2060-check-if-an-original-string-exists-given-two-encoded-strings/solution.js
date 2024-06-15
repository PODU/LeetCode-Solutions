/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
// two-pointer DFS with memoization over (i, j, diff), where i/j scan s1/s2
var possiblyEquals = function(s1, s2) {
    const n1 = s1.length, n2 = s2.length;
    const isD = (c) => c >= '0' && c <= '9';
    const memo = new Set();
    const nums = (s, i) => {
        const res = [];
        let val = 0;
        for (let j = i; j < Math.min(i + 3, s.length) && isD(s[j]); j++) {
            val = val * 10 + (+s[j]);
            res.push([val, j + 1]);
        }
        return res;
    };
    const dfs = (i, j, diff) => {
        const key = i + ',' + j + ',' + diff;
        if (memo.has(key)) return false;
        memo.add(key);
        if (i === n1 && j === n2) return diff === 0;
        if (i < n1 && isD(s1[i])) {
            for (const [v, ni] of nums(s1, i)) if (dfs(ni, j, diff + v)) return true;
            return false;
        }
        if (j < n2 && isD(s2[j])) {
            for (const [v, nj] of nums(s2, j)) if (dfs(i, nj, diff - v)) return true;
            return false;
        }
        if (diff > 0) { // s1 ahead: an s2 letter fills one slot
            return j < n2 ? dfs(i, j + 1, diff - 1) : false;
        } else if (diff < 0) { // s2 ahead: an s1 letter fills one slot
            return i < n1 ? dfs(i + 1, j, diff + 1) : false;
        } else { // aligned: two literal letters must match
            return i < n1 && j < n2 && s1[i] === s2[j] ? dfs(i + 1, j + 1, 0) : false;
        }
    };
    return dfs(0, 0, 0);
};
