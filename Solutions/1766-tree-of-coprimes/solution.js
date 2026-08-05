/**
 * @param {number[]} nums
 * @param {number[][]} edges
 * @return {number[]}
 */
var getCoprimes = function(nums, edges) {
    const n = nums.length;
    const gcd = (a, b) => { while (b) { [a, b] = [b, a % b]; } return a; };
    const coprime = Array.from({ length: 51 }, (_, i) =>
        Array.from({ length: 51 }, (_, j) => gcd(i, j) === 1));

    const adj = Array.from({ length: n }, () => []);
    for (const [u, v] of edges) { adj[u].push(v); adj[v].push(u); }

    const ans = new Array(n).fill(-1);
    const stacks = Array.from({ length: 51 }, () => []);

    // iterative DFS with enter/exit handling
    const stack = [[0, -1, 0, false]]; // [node, parent, depth, processed]
    while (stack.length) {
        const frame = stack[stack.length - 1];
        const [node, parent, depth, processed] = frame;
        if (!processed) {
            frame[3] = true;
            const val = nums[node];
            let bestDepth = -1, bestNode = -1;
            for (let v = 1; v <= 50; v++) {
                if (!coprime[val][v]) continue;
                const st = stacks[v];
                if (st.length) {
                    const [d, nd] = st[st.length - 1];
                    if (d > bestDepth) { bestDepth = d; bestNode = nd; }
                }
            }
            ans[node] = bestNode;
            stacks[val].push([depth, node]);
            for (const nxt of adj[node]) {
                if (nxt !== parent) stack.push([nxt, node, depth + 1, false]);
            }
        } else {
            stacks[nums[node]].pop();
            stack.pop();
        }
    }
    return ans;
};
