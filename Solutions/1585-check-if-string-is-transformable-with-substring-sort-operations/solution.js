/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isTransformable = function(s, t) {
    const n = s.length;
    const pos = Array.from({ length: 10 }, () => []);
    for (let i = 0; i < n; i++) pos[s.charCodeAt(i) - 48].push(i);
    const idx = new Int32Array(10);
    for (let i = 0; i < n; i++) {
        const d = t.charCodeAt(i) - 48;
        if (idx[d] >= pos[d].length) return false;
        const p = pos[d][idx[d]];
        for (let smaller = 0; smaller < d; smaller++) {
            if (idx[smaller] < pos[smaller].length && pos[smaller][idx[smaller]] < p) return false;
        }
        idx[d]++;
    }
    return true;
};
