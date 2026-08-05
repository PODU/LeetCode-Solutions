/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} succProb
 * @param {number} start_node
 * @param {number} end_node
 * @return {number}
 */
// dijkstra maximizing the product of probabilities (all factors in
var maxProbability = function(n, edges, succProb, start_node, end_node) {
    const head = new Int32Array(n).fill(-1);
    const m = edges.length * 2;
    const to = new Int32Array(m), next = new Int32Array(m);
    const w = new Float64Array(m);
    let cnt = 0;
    const addEdge = (a, b, p) => { to[cnt] = b; w[cnt] = p; next[cnt] = head[a]; head[a] = cnt++; };
    for (let i = 0; i < edges.length; i++) {
        const [a, b] = edges[i];
        addEdge(a, b, succProb[i]);
        addEdge(b, a, succProb[i]);
    }
    const best = new Float64Array(n);
    best[start_node] = 1;
    // binary max-heap of (prob, node)
    const hp = new Float64Array(m + 2), hn = new Int32Array(m + 2);
    let size = 0;
    const push = (p, v) => {
        let i = ++size;
        while (i > 1 && hp[i >> 1] < p) { hp[i] = hp[i >> 1]; hn[i] = hn[i >> 1]; i >>= 1; }
        hp[i] = p; hn[i] = v;
    };
    const pop = () => {
        const tp = hp[1], tv = hn[1];
        const lp = hp[size], lv = hn[size--];
        let i = 1;
        while (2 * i <= size) {
            let c = 2 * i;
            if (c < size && hp[c + 1] > hp[c]) c++;
            if (hp[c] <= lp) break;
            hp[i] = hp[c]; hn[i] = hn[c]; i = c;
        }
        if (size) { hp[i] = lp; hn[i] = lv; }
        return [tp, tv];
    };
    push(1, start_node);
    while (size) {
        const [p, v] = pop();
        if (p < best[v]) continue;
        if (v === end_node) return p;
        for (let e = head[v]; e !== -1; e = next[e]) {
            const np = p * w[e];
            if (np > best[to[e]]) {
                best[to[e]] = np;
                push(np, to[e]);
            }
        }
    }
    return 0;
};
