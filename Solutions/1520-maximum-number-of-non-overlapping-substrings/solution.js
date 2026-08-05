/**
 * @param {string} s
 * @return {string[]}
 */
// for each character present, grow [first[c], last[c]] until closed
var maxNumOfSubstrings = function(s) {
    const n = s.length;
    const first = new Int32Array(26).fill(-1), last = new Int32Array(26).fill(-1);
    for (let i = 0; i < n; i++) {
        const c = s.charCodeAt(i) - 97;
        if (first[c] === -1) first[c] = i;
        last[c] = i;
    }
    const intervals = [];
    for (let c = 0; c < 26; c++) {
        if (first[c] === -1) continue;
        let l = first[c], r = last[c], ok = true;
        for (let i = l; i <= r; i++) {
            const d = s.charCodeAt(i) - 97;
            if (first[d] < l) { ok = false; break; }
            if (last[d] > r) r = last[d];
        }
        if (ok) intervals.push([l, r]);
    }
    intervals.sort((a, b) => a[1] - b[1]);
    const res = [];
    let end = -1;
    for (const [l, r] of intervals) {
        if (l > end) {
            res.push(s.slice(l, r + 1));
            end = r;
        }
    }
    return res;
};
