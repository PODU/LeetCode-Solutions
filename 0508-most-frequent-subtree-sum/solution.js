/**
 * @param {TreeNode} root
 * @return {number[]}
 */
var findFrequentTreeSum = function(root) {
    const counts = new Map();
    let maxFreq = 0;

    const dfs = (node) => {
        if (!node) return 0;
        const sum = node.val + dfs(node.left) + dfs(node.right);
        const freq = (counts.get(sum) || 0) + 1;
        counts.set(sum, freq);
        if (freq > maxFreq) maxFreq = freq;
        return sum;
    };
    dfs(root);

    const result = [];
    for (const [sum, freq] of counts) {
        if (freq === maxFreq) result.push(sum);
    }
    return result;
};
