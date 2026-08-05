/**
 * @param {TreeNode} root
 */
var FindElements = function(root) {
    this.values = new Set();
    const dfs = (node, val) => {
        if (node === null) return;
        this.values.add(val);
        dfs(node.left, 2 * val + 1);
        dfs(node.right, 2 * val + 2);
    };
    dfs(root, 0);
};

/**
 * @param {number} target
 * @return {boolean}
 */
FindElements.prototype.find = function(target) {
    return this.values.has(target);
};
