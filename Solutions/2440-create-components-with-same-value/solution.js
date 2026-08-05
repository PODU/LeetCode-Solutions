/**
 * @param {number[]} nums
 * @param {number[][]} edges
 * @return {number}
 */
// if the tree is split into c equal-value components, each has value total/c, so the
var componentValue = function(nums, edges) {
    const n = nums.length;
    let total = 0, maxNum = 0;
    for (const x of nums) { total += x; if (x > maxNum) maxNum = x; }

    const adj = Array.from({ length: n }, () => []);
    for (const [a, b] of edges) { adj[a].push(b); adj[b].push(a); }
    const parent = new Array(n).fill(-1);
    const order = [];
    const q = [0]; parent[0] = 0; let head = 0;
    const visited = new Uint8Array(n); visited[0] = 1;
    while (head < q.length) {
        const u = q[head++]; order.push(u);
        for (const v of adj[u]) if (!visited[v]) { visited[v] = 1; parent[v] = u; q.push(v); }
    }

    const feasible = (target) => {
        const val = nums.slice();
        for (let i = order.length - 1; i >= 1; i--) { // skip root at index 0
            const node = order[i];
            if (val[node] === target) continue; // cut here
            if (val[node] > target) return false;
            val[parent[node]] += val[node];
        }
        return val[0] === target;
    };

    for (let parts = n; parts >= 1; parts--) {
        if (total % parts !== 0) continue;
        const target = total / parts;
        if (target < maxNum) continue;
        if (feasible(target)) return parts - 1;
    }
    return 0;
};
