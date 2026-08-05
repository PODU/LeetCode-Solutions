/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {string} labels
 * @return {number[]}
 */
var countSubTrees = function(n, edges, labels) {
    const head = new Int32Array(n).fill(-1);
    const to = new Int32Array(2 * (n - 1)), next = new Int32Array(2 * (n - 1));
    let cnt = 0;
    for (const [a, b] of edges) {
        to[cnt] = b; next[cnt] = head[a]; head[a] = cnt++;
        to[cnt] = a; next[cnt] = head[b]; head[b] = cnt++;
    }
    const counts = new Int32Array(n * 26);
    const ans = new Array(n);
    const parent = new Int32Array(n).fill(-2);
    const stack = [0];
    parent[0] = -1;
    const order = new Int32Array(n);
    let oi = 0;
    while (stack.length) {
        const v = stack.pop();
        order[oi++] = v;
        for (let e = head[v]; e !== -1; e = next[e]) {
            const u = to[e];
            if (parent[u] === -2) { parent[u] = v; stack.push(u); }
        }
    }
    for (let i = n - 1; i >= 0; i--) {
        const v = order[i];
        const lbl = labels.charCodeAt(v) - 97;
        counts[v * 26 + lbl]++;
        ans[v] = counts[v * 26 + lbl];
        const p = parent[v];
        if (p >= 0) {
            for (let c = 0; c < 26; c++) counts[p * 26 + c] += counts[v * 26 + c];
        }
    }
    return ans;
};
