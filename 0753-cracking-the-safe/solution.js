/**
 * @param {number} n
 * @param {number} k
 * @return {string}
 */
var crackSafe = function(n, k) {
    if (n === 1) {
        let single = "";
        for (let d = 0; d < k; d++) single += d;
        return single;
    }

    const visited = new Set();
    const result = [];
    const start = "0".repeat(n - 1);

    const dfs = (node) => {
        for (let d = 0; d < k; d++) {
            const edge = node + d;
            if (!visited.has(edge)) {
                visited.add(edge);
                dfs(edge.slice(1)); // next (n-1)-prefix
                result.push(String(d));
            }
        }
    };

    dfs(start);
    return result.join("") + start;
};
