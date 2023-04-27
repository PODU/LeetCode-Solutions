/**
 * @param {TreeNode} root
 * @return {number[][]}
 */
var verticalTraversal = function(root) {
    const entries = []; // [col, row, val]

    const dfs = (node, row, col) => {
        if (node === null) return;
        entries.push([col, row, node.val]);
        dfs(node.left, row + 1, col - 1);
        dfs(node.right, row + 1, col + 1);
    };
    dfs(root, 0, 0);

    entries.sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]);

    const out = [];
    let prevCol = Infinity;
    for (const [col, , val] of entries) {
        if (col !== prevCol) {
            out.push([]);
            prevCol = col;
        }
        out[out.length - 1].push(val);
    }
    return out;
};
