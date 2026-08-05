/**
 * @param {number} n
 * @param {number[]} parent
 */
// binary lifting. up[j][v] = 2^j-th ancestor of v (-1 if none);
var TreeAncestor = function(n, parent) {
    let log = 1;
    while ((1 << log) < n) log++;
    this.up = [Int32Array.from(parent)];
    for (let j = 1; j <= log; j++) {
        const prev = this.up[j - 1];
        const cur = new Int32Array(n);
        for (let v = 0; v < n; v++) {
            const mid = prev[v];
            cur[v] = mid === -1 ? -1 : prev[mid];
        }
        this.up.push(cur);
    }
};

/**
 * @param {number} node
 * @param {number} k
 * @return {number}
 */
TreeAncestor.prototype.getKthAncestor = function(node, k) {
    for (let j = 0; k > 0 && node !== -1; j++, k >>= 1) {
        if (k & 1) node = this.up[j][node];
    }
    return node;
};
