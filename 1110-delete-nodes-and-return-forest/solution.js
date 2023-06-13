/**
 * @param {TreeNode} root
 * @param {number[]} to_delete
 * @return {TreeNode[]}
 */
var delNodes = function(root, to_delete) {
    const del = new Set(to_delete);
    const forest = [];

    const dfs = (node, isRoot) => {
        if (node === null) return null;
        const deleted = del.has(node.val);
        if (isRoot && !deleted) forest.push(node);
        node.left = dfs(node.left, deleted);
        node.right = dfs(node.right, deleted);
        return deleted ? null : node;
    };

    dfs(root, true);
    return forest;
};
