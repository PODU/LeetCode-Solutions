/**
 * @param {number} n
 * @return {TreeNode[]}
 */
var generateTrees = function(n) {
    if (n === 0) return [];

    const build = (lo, hi) => {
        if (lo > hi) return [null];
        const trees = [];
        for (let r = lo; r <= hi; r++) {
            const lefts = build(lo, r - 1);
            const rights = build(r + 1, hi);
            for (const l of lefts) {
                for (const rt of rights) {
                    trees.push(new TreeNode(r, l, rt));
                }
            }
        }
        return trees;
    };

    return build(1, n);
};
