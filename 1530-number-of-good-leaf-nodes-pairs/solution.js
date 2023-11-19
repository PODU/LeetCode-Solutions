/**
 * @param {TreeNode} root
 * @param {number} distance
 * @return {number}
 */
var countPairs = function(root, distance) {
    let ans = 0;
    const dfs = node => {
        if (!node) return [];
        if (!node.left && !node.right) return [1]; // one leaf at depth 1 (edge to parent view)
        const L = dfs(node.left), R = dfs(node.right);
        for (let i = 0; i < L.length; i++) {
            for (let j = 0; j < R.length; j++) {
                if (i + 1 + j + 1 <= distance) ans += L[i] * R[j];
            }
        }
        const up = [];
        for (let i = 0; i < Math.min(L.length, distance - 1); i++) up[i + 1] = (up[i + 1] || 0) + L[i];
        for (let j = 0; j < Math.min(R.length, distance - 1); j++) up[j + 1] = (up[j + 1] || 0) + R[j];
        for (let i = 0; i < up.length; i++) if (up[i] === undefined) up[i] = 0;
        return up;
    };
    dfs(root);
    return ans;
};
