/**
 * @param {ListNode} head
 * @param {TreeNode} root
 * @return {boolean}
 */
var isSubPath = function(head, root) {
    const match = (node, tree) => {
        if (node === null) return true;
        if (tree === null || tree.val !== node.val) return false;
        return match(node.next, tree.left) || match(node.next, tree.right);
    };
    const dfs = (tree) => {
        if (tree === null) return false;
        return match(head, tree) || dfs(tree.left) || dfs(tree.right);
    };
    return dfs(root);
};
