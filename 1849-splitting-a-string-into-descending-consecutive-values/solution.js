/**
 * @param {string} s
 * @return {boolean}
 */
var splitString = function(s) {
    const n = s.length;
    const dfs = (idx, prev) => {
        if (idx === n) return true;
        const need = prev - 1n;
        let val = 0n;
        for (let end = idx; end < n; end++) {
            val = val * 10n + BigInt(s.charCodeAt(end) - 48);
            if (val === need) { if (dfs(end + 1, val)) return true; }
            if (val > need) break; // longer prefixes only grow larger
        }
        return false;
    };
    let first = 0n;
    for (let end = 0; end < n - 1; end++) { // leave at least one char for a second part
        first = first * 10n + BigInt(s.charCodeAt(end) - 48);
        if (dfs(end + 1, first)) return true;
    }
    return false;
};
