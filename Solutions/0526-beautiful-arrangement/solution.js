/**
 * @param {number} n
 * @return {number}
 */
var countArrangement = function(n) {
    const visited = new Array(n + 1).fill(false);
    let count = 0;

    const backtrack = function(pos) {
        if (pos === 0) {
            count++;
            return;
        }
        for (let v = 1; v <= n; v++) {
            if (!visited[v] && (pos % v === 0 || v % pos === 0)) {
                visited[v] = true;
                backtrack(pos - 1);
                visited[v] = false;
            }
        }
    };

    backtrack(n);
    return count;
};
