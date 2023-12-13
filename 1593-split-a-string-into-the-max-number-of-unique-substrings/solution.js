/**
 * @param {string} s
 * @return {number}
 */
// backtracking over cut positions, keeping a set of used substrings;
var maxUniqueSplit = function(s) {
    const n = s.length;
    const seen = new Set();
    let best = 0;
    const dfs = (start, count) => {
        if (count + (n - start) <= best) return; // prune: can't beat best
        if (start === n) { best = Math.max(best, count); return; }
        for (let end = start + 1; end <= n; end++) {
            const piece = s.slice(start, end);
            if (!seen.has(piece)) {
                seen.add(piece);
                dfs(end, count + 1);
                seen.delete(piece);
            }
        }
    };
    dfs(0, 0);
    return best;
};
