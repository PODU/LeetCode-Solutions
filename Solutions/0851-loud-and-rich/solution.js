/**
 * @param {number[][]} richer
 * @param {number[]} quiet
 * @return {number[]}
 */
// build a graph with an edge b -> a for each [a, b] (from a person to
var loudAndRich = function(richer, quiet) {
    const n = quiet.length;
    const adj = Array.from({ length: n }, () => []);
    for (const [a, b] of richer) {
        adj[b].push(a); // b can look up to the richer a
    }

    const answer = new Array(n).fill(-1);

    const dfs = (x) => {
        if (answer[x] !== -1) return answer[x];
        answer[x] = x;
        for (const y of adj[x]) {
            const cand = dfs(y);
            if (quiet[cand] < quiet[answer[x]]) answer[x] = cand;
        }
        return answer[x];
    };

    for (let i = 0; i < n; i++) dfs(i);
    return answer;
};
