/**
 * @param {TreeNode} root
 * @return {TreeNode}
 */
var increasingBST = function(root) {
    const dummy = new TreeNode(0);
    let tail = dummy;

    const inorder = (node) => {
        if (node === null) return;
        inorder(node.left);
        node.left = null;
        tail.right = node;
        tail = node;
        inorder(node.right);
    };

    inorder(root);
    return dummy.right;
};
