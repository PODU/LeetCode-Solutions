/**
 * @param {TreeNode} root
 * @return {string[][]}
 */
var printTree = function(root) {
    const height = (node) => node ? 1 + Math.max(height(node.left), height(node.right)) : -1;
    const h = height(root);
    const rows = h + 1;
    const cols = (1 << (h + 1)) - 1;

    const grid = Array.from({ length: rows }, () => new Array(cols).fill(""));

    const fill = (node, row, left, right) => {
        if (!node) return;
        const mid = (left + right) >> 1;
        grid[row][mid] = String(node.val);
        fill(node.left, row + 1, left, mid - 1);
        fill(node.right, row + 1, mid + 1, right);
    };

    fill(root, 0, 0, cols - 1);
    return grid;
};
