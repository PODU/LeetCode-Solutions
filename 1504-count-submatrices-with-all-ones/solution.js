/**
 * @param {number[][]} mat
 * @return {number}
 */
var numSubmat = function(mat) {
    const m = mat.length, n = mat[0].length;
    const h = new Int32Array(n);
    const cnt = new Float64Array(n);
    const stack = new Int32Array(n);
    let total = 0;
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) h[j] = mat[i][j] === 0 ? 0 : h[j] + 1;
        let top = -1;
        for (let j = 0; j < n; j++) {
            while (top >= 0 && h[stack[top]] >= h[j]) top--;
            if (top >= 0) {
                const p = stack[top];
                cnt[j] = cnt[p] + h[j] * (j - p);
            } else {
                cnt[j] = h[j] * (j + 1);
            }
            stack[++top] = j;
            total += cnt[j];
        }
    }
    return total;
};
