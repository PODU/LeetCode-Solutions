/**
 * @param {number[][]} mat
 * @param {number[][]} target
 * @return {boolean}
 */
var findRotation = function(mat, target) {
    const n = mat.length;
    const equals = (a, b) => {
        for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (a[i][j] !== b[i][j]) return false;
        return true;
    };
    const rotate = (a) => {
        const r = Array.from({ length: n }, () => new Array(n));
        for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) r[j][n - 1 - i] = a[i][j];
        return r;
    };
    let cur = mat;
    for (let k = 0; k < 4; k++) {
        if (equals(cur, target)) return true;
        cur = rotate(cur);
    }
    return false;
};
