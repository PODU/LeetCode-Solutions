// definition for a _Node
// this.val = val;
// };

/**
 * @param {_Node|null} root
 * @return {number[]}
 */
var postorder = function(root) {
    const result = [];
    const dfs = (node) => {
        if (!node) return;
        for (const child of node.children) {
            dfs(child);
        }
        result.push(node.val);
    };
    dfs(root);
    return result;
};
