/**
 * @param {string} s
 * @param {string} t
 * @return {number}
 */
// the score depends only on the min and max removed indices, so the optimal removal is a
var minimumScore = function(s, t) {
    const n = s.length, m = t.length;
    const INF = Infinity;
    // pre[l] = # of s chars consumed matching first l chars of t (INF if impossible)
    const pre = new Array(m + 1).fill(INF);
    pre[0] = 0;
    let j = 0;
    for (let i = 0; i < m; i++) {
        while (j < n && s[j] !== t[i]) j++;
        if (j < n) { j++; pre[i + 1] = j; }
        else break; // remaining prefixes impossible, stay INF
    }
    const suf = new Array(m + 1).fill(-1);
    suf[m] = n;
    let p = n - 1;
    for (let i = m - 1; i >= 0; i--) {
        while (p >= 0 && s[p] !== t[i]) p--;
        if (p >= 0) { suf[i] = p; p--; }
        else break; // remaining suffixes impossible, stay -1
    }

    let ans = m; // remove everything
    let r = 0;
    for (let l = 0; l <= m; l++) {
        if (pre[l] === INF) break;
        if (r < l) r = l;
        while (r <= m && suf[r] < pre[l]) r++; // suf[r] == -1 also skipped
        if (r <= m) ans = Math.min(ans, r - l);
    }
    return ans;
};
