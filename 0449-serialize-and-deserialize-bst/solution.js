// serialize the BST as a preorder traversal of node values (comma-joined)

/**
 * @param {TreeNode} root
 * @return {string}
 */
var serialize = function(root) {
    const out = [];
    const preorder = (node) => {
        if (!node) return;
        out.push(node.val);
        preorder(node.left);
        preorder(node.right);
    };
    preorder(root);
    return out.join(',');
};

/**
 * @param {string} data
 * @return {TreeNode}
 */
var deserialize = function(data) {
    if (data.length === 0) return null;
    const vals = data.split(',').map(Number);
    let idx = 0;

    const build = (lower, upper) => {
        if (idx === vals.length) return null;
        const val = vals[idx];
        if (val < lower || val > upper) return null;
        idx++;
        const node = new TreeNode(val);
        node.left = build(lower, val);
        node.right = build(val, upper);
        return node;
    };

    return build(-Infinity, Infinity);
};

