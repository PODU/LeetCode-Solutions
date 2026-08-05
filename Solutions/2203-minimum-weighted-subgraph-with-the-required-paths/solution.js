/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} src1
 * @param {number} src2
 * @param {number} dest
 * @return {number}
 */
// own binary heap — LeetCode's judge preloads a global MinHeap, so use a distinct name
class BinHeap {
    constructor(cmp) { this.a = []; this.cmp = cmp; }
    size() { return this.a.length; }
    push(x) {
        const a = this.a; a.push(x);
        let i = a.length - 1;
        while (i > 0) { const p = (i - 1) >> 1; if (this.cmp(a[i], a[p]) < 0) { [a[i], a[p]] = [a[p], a[i]]; i = p; } else break; }
    }
    pop() {
        const a = this.a, top = a[0], last = a.pop();
        if (a.length) {
            a[0] = last; let i = 0; const n = a.length;
            while (true) {
                let l = 2 * i + 1, r = 2 * i + 2, s = i;
                if (l < n && this.cmp(a[l], a[s]) < 0) s = l;
                if (r < n && this.cmp(a[r], a[s]) < 0) s = r;
                if (s !== i) { [a[i], a[s]] = [a[s], a[i]]; i = s; } else break;
            }
        }
        return top;
    }
}
var minimumWeight = function(n, edges, src1, src2, dest) {
    const adj = Array.from({ length: n }, () => []);
    const radj = Array.from({ length: n }, () => []);
    for (const [u, v, w] of edges) { adj[u].push([v, w]); radj[v].push([u, w]); }
    const dij = (graph, s) => {
        const dist = new Array(n).fill(Infinity); dist[s] = 0;
        const h = new BinHeap((a, b) => a[0] - b[0]); h.push([0, s]);
        while (h.size()) {
            const [d, u] = h.pop();
            if (d > dist[u]) continue;
            for (const [v, w] of graph[u]) {
                if (d + w < dist[v]) { dist[v] = d + w; h.push([dist[v], v]); }
            }
        }
        return dist;
    };
    const d1 = dij(adj, src1), d2 = dij(adj, src2), dd = dij(radj, dest);
    let ans = Infinity;
    for (let v = 0; v < n; v++) {
        if (d1[v] < Infinity && d2[v] < Infinity && dd[v] < Infinity)
            ans = Math.min(ans, d1[v] + d2[v] + dd[v]);
    }
    return ans === Infinity ? -1 : ans;
};
