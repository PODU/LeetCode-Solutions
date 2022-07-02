/**
 * @param {TreeNode} root
 * @return {string[]}
 */
var binaryTreePaths = function(root) {
    const paths = [];
    if (root === null) return paths;

    const dfs = (node, prefix) => {
        const path = prefix + node.val;
        if (node.left === null && node.right === null) {
            paths.push(path);
            return;
        }
        if (node.left !== null) dfs(node.left, path + '->');
        if (node.right !== null) dfs(node.right, path + '->');
    };

    dfs(root, '');
    return paths;
};
