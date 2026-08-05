/**
 * @param {number[]} nums
 * @param {number[][]} edges
 * @return {number}
 */
var minimumScore = function(nums, edges) {
    const n = nums.length;
    const adj = Array.from({ length: n }, () => []);
    for (const [a, b] of edges) { adj[a].push(b); adj[b].push(a); }
    const sub = new Array(n).fill(0), tin = new Array(n), tout = new Array(n);
    let timer = 0, total = 0;
    for (const x of nums) total ^= x;

    // iterative DFS to compute subtree xor + euler times
    const parent = new Array(n).fill(-1);
    const order = [];
    const stack = [[0, -1]];
    while (stack.length) {
        const [node, p] = stack.pop();
        parent[node] = p;
        tin[node] = timer++;
        order.push(node);
        for (const nb of adj[node]) if (nb !== p) stack.push([nb, node]);
    }
    // process in reverse discovery order so children finish before parents for xor
    for (let i = order.length - 1; i >= 0; i--) {
        const node = order[i];
        sub[node] ^= nums[node];
        if (parent[node] !== -1) sub[parent[node]] ^= sub[node];
    }
    // recompute tout via a full DFS to get correct subtree intervals
    timer = 0;
    const st2 = [[0, -1, false]];
    while (st2.length) {
        const top = st2[st2.length - 1];
        const [node, p, processed] = top;
        if (!processed) {
            tin[node] = timer++;
            top[2] = true;
            for (const nb of adj[node]) if (nb !== p) st2.push([nb, node, false]);
        } else {
            tout[node] = timer++;
            st2.pop();
        }
    }
    const isAnc = (a, b) => tin[a] <= tin[b] && tout[b] <= tout[a];

    const nodes = [];
    for (let i = 1; i < n; i++) nodes.push(i); // each non-root node = one removable edge
    let ans = Infinity;
    for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
            const u = nodes[i], v = nodes[j];
            let a, b, c;
            if (isAnc(u, v)) { a = sub[v]; b = sub[u] ^ sub[v]; c = total ^ sub[u]; }
            else if (isAnc(v, u)) { a = sub[u]; b = sub[v] ^ sub[u]; c = total ^ sub[v]; }
            else { a = sub[u]; b = sub[v]; c = total ^ sub[u] ^ sub[v]; }
            const hi = Math.max(a, b, c), lo = Math.min(a, b, c);
            if (hi - lo < ans) ans = hi - lo;
        }
    }
    return ans;
};
