// recursive DFS: visit node (push val), then recurse over each child in order

// function _Node(val, children) {

/**
 * @param {_Node|null} root
 * @return {number[]}
 */
var preorder = function(root) {
    const result = [];
    const dfs = (node) => {
        if (!node) return;
        result.push(node.val);
        for (const child of node.children) {
            dfs(child);
        }
    };
    dfs(root);
    return result;
};
