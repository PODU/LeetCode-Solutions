/**
 * @param {number[]} destination
 * @param {number} k
 * @return {string}
 */
var kthSmallestPath = function(destination, k) {
    let [v, h] = destination;
    const N = v + h;
    const C = Array.from({ length: N + 1 }, () => new Array(N + 1).fill(0));
    for (let i = 0; i <= N; i++) {
        C[i][0] = 1;
        for (let j = 1; j <= i; j++) C[i][j] = C[i - 1][j - 1] + C[i - 1][j];
    }
    let res = '';
    while (h > 0 || v > 0) {
        if (h === 0) { res += 'V'; v--; continue; }
        if (v === 0) { res += 'H'; h--; continue; }
        // paths that start with 'H': arrange remaining h-1 H's and v V's
        const ways = C[h - 1 + v][v];
        if (k <= ways) { res += 'H'; h--; }
        else { k -= ways; res += 'V'; v--; }
    }
    return res;
};
