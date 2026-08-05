/**
 * @param {TreeNode} root
 * @param {number} n
 * @param {number} x
 * @return {boolean}
 */
var btreeGameWinningMove = function(root, n, x) {
    let leftSize = 0, rightSize = 0;

    const count = (node) => {
        if (node === null) return 0;
        const l = count(node.left);
        const r = count(node.right);
        if (node.val === x) {
            leftSize = l;
            rightSize = r;
        }
        return l + r + 1;
    };
    count(root);

    const rest = n - leftSize - rightSize - 1;
    const biggest = Math.max(leftSize, rightSize, rest);
    return biggest > n - biggest;
};
