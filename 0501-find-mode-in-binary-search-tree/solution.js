/**
 * @param {TreeNode} root
 * @return {number[]}
 */
var findMode = function(root) {
    let modes = [];
    let bestCount = 0;
    let curCount = 0;
    let curVal = null;

    const handle = (val) => {
        if (val === curVal) {
            curCount++;
        } else {
            curVal = val;
            curCount = 1;
        }
        if (curCount > bestCount) {
            bestCount = curCount;
            modes = [val];
        } else if (curCount === bestCount) {
            modes.push(val);
        }
    };

    const inorder = (node) => {
        if (!node) return;
        inorder(node.left);
        handle(node.val);
        inorder(node.right);
    };

    inorder(root);
    return modes;
};
