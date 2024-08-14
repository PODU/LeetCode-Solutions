/**
 * @param {string} s
 * @param {string} queryCharacters
 * @param {number[]} queryIndices
 * @return {number[]}
 */
var longestRepeating = function(s, queryCharacters, queryIndices) {
    const n = s.length;
    const arr = [...s];
    const N = 4 * n;
    const pref = new Int32Array(N), suf = new Int32Array(N), best = new Int32Array(N);
    const len = new Int32Array(N);
    const lc = new Array(N).fill(''), rc = new Array(N).fill('');

    const pull = (node, l, r) => {
        const lft = 2 * node, rgt = 2 * node + 1;
        lc[node] = lc[lft]; rc[node] = rc[rgt];
        len[node] = len[lft] + len[rgt];
        pref[node] = pref[lft];
        if (pref[lft] === len[lft] && rc[lft] === lc[rgt]) pref[node] += pref[rgt];
        suf[node] = suf[rgt];
        if (suf[rgt] === len[rgt] && lc[rgt] === rc[lft]) suf[node] += suf[lft];
        best[node] = Math.max(best[lft], best[rgt]);
        if (rc[lft] === lc[rgt]) best[node] = Math.max(best[node], suf[lft] + pref[rgt]);
    };

    const build = (node, l, r) => {
        if (l === r) {
            pref[node] = suf[node] = best[node] = len[node] = 1;
            lc[node] = rc[node] = arr[l];
            return;
        }
        const m = (l + r) >> 1;
        build(2 * node, l, m);
        build(2 * node + 1, m + 1, r);
        pull(node, l, r);
    };

    const update = (node, l, r, idx, ch) => {
        if (l === r) { lc[node] = rc[node] = ch; return; }
        const m = (l + r) >> 1;
        if (idx <= m) update(2 * node, l, m, idx, ch);
        else update(2 * node + 1, m + 1, r, idx, ch);
        pull(node, l, r);
    };

    build(1, 0, n - 1);
    const ans = [];
    for (let i = 0; i < queryIndices.length; i++) {
        update(1, 0, n - 1, queryIndices[i], queryCharacters[i]);
        ans.push(best[1]);
    }
    return ans;
};
