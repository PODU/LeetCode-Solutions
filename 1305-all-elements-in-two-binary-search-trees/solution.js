/**
 * @param {TreeNode} root1
 * @param {TreeNode} root2
 * @return {number[]}
 */
var getAllElements = function(root1, root2) {
    const inorder = (node, out) => {
        if (node === null) return out;
        inorder(node.left, out);
        out.push(node.val);
        inorder(node.right, out);
        return out;
    };
    const a = inorder(root1, []);
    const b = inorder(root2, []);

    const out = [];
    let i = 0, j = 0;
    while (i < a.length || j < b.length) {
        if (j >= b.length || (i < a.length && a[i] <= b[j])) out.push(a[i++]);
        else out.push(b[j++]);
    }
    return out;
};
