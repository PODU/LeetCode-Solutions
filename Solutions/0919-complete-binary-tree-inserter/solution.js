/**
 * @param {TreeNode} root
 */
var CBTInserter = function(root) {
    this.root = root;
    this.candidates = []; // nodes with < 2 children, in level order
    this.head = 0;

    const bfs = [root];
    for (let i = 0; i < bfs.length; i++) {
        const node = bfs[i];
        if (node.left) bfs.push(node.left);
        if (node.right) bfs.push(node.right);
        if (!node.left || !node.right) this.candidates.push(node);
    }
};

/**
 * @param {number} val
 * @return {number}
 */
CBTInserter.prototype.insert = function(val) {
    const node = new TreeNode(val);
    const parent = this.candidates[this.head];
    if (parent.left === null) {
        parent.left = node;
    } else {
        parent.right = node;
        this.head++; // parent now full
    }
    this.candidates.push(node);
    return parent.val;
};

/**
 * @return {TreeNode}
 */
CBTInserter.prototype.get_root = function() {
    return this.root;
};
