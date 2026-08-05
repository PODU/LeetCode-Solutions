/**
 * @param {TreeNode} root
 * @return {number}
 */
var minimumOperations = function(root) {
    let ops = 0;
    let level = [root];
    const minSwaps = (arr) => {
        const n = arr.length;
        const idx = arr.map((_, i) => i).sort((a, b) => arr[a] - arr[b]);
        const seen = new Array(n).fill(false);
        let swaps = 0;
        for (let i = 0; i < n; i++) {
            if (seen[i] || idx[i] === i) continue;
            let cycle = 0, j = i;
            while (!seen[j]) { seen[j] = true; j = idx[j]; cycle++; }
            swaps += cycle - 1;
        }
        return swaps;
    };
    while (level.length) {
        ops += minSwaps(level.map((node) => node.val));
        const next = [];
        for (const node of level) {
            if (node.left) next.push(node.left);
            if (node.right) next.push(node.right);
        }
        level = next;
    }
    return ops;
};
