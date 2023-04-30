/**
 * @param {TreeNode} root
 * @param {number} x
 * @param {number} y
 * @return {boolean}
 */
// DFS locating each value's (depth, parent); compare
var isCousins = function(root, x, y) {
    let infoX = null, infoY = null;

    const dfs = (node, depth, parent) => {
        if (node === null) return;
        if (node.val === x) infoX = [depth, parent];
        if (node.val === y) infoY = [depth, parent];
        dfs(node.left, depth + 1, node);
        dfs(node.right, depth + 1, node);
    };

    dfs(root, 0, null);
    return infoX !== null && infoY !== null &&
        infoX[0] === infoY[0] && infoX[1] !== infoY[1];
};
