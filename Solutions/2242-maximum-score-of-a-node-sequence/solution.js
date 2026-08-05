/**
 * @param {number[]} scores
 * @param {number[][]} edges
 * @return {number}
 */
var maximumScore = function(scores, edges) {
    const n = scores.length;
    const top = Array.from({ length: n }, () => []);
    const consider = (node, nb) => {
        const arr = top[node];
        arr.push(nb);
        arr.sort((x, y) => scores[y] - scores[x]);
        if (arr.length > 3) arr.length = 3;
    };
    for (const [u, v] of edges) { consider(u, v); consider(v, u); }
    let ans = -1;
    for (const [u, v] of edges) {
        for (const a of top[u]) {
            if (a === v) continue;
            for (const b of top[v]) {
                if (b === u || b === a) continue;
                const s = scores[a] + scores[u] + scores[v] + scores[b];
                if (s > ans) ans = s;
            }
        }
    }
    return ans;
};
