/**
 * @param {number[]} parent
 * @param {string} s
 * @return {number}
 */
// rooted tree. For each node, longest[node] is the longest downward chain
var longestPath = function(parent, s) {
    const n = parent.length;
    const children = Array.from({ length: n }, () => []);
    for (let i = 1; i < n; i++) children[parent[i]].push(i);

    // reverse-topological order via explicit stack
    const order = [];
    const stack = [0];
    while (stack.length) {
        const node = stack.pop();
        order.push(node);
        for (const c of children[node]) stack.push(c);
    }

    const longest = new Int32Array(n);
    let ans = 1;
    for (let idx = order.length - 1; idx >= 0; idx--) {
        const node = order[idx];
        let best1 = 0, best2 = 0;
        for (const c of children[node]) {
            if (s[c] !== s[node]) {
                const l = longest[c];
                if (l > best1) { best2 = best1; best1 = l; }
                else if (l > best2) { best2 = l; }
            }
        }
        longest[node] = best1 + 1;
        if (best1 + best2 + 1 > ans) ans = best1 + best2 + 1;
    }
    return ans;
};
