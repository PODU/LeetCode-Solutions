/**
 * @param {TreeNode} root
 * @return {number}
 */
var maxProduct = function(root) {
    const sums = [];
    const walk = (node) => {
        if (node === null) return 0;
        const s = node.val + walk(node.left) + walk(node.right);
        sums.push(s);
        return s;
    };
    const total = walk(root);

    let bestSub = 0;
    let bestDiff = Infinity;
    for (const s of sums) {
        if (s === total) continue;
        const diff = Math.abs(total - 2 * s);
        if (diff < bestDiff) {
            bestDiff = diff;
            bestSub = s;
        }
    }
    return Number(BigInt(bestSub) * BigInt(total - bestSub) % 1000000007n);
};
