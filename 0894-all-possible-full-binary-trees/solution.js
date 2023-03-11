/**
 * @param {number} n
 * @return {TreeNode[]}
 */
// memoized recursion. Full trees exist only for odd n. For n nodes,
var allPossibleFBT = function(n) {
    const memo = new Map();

    const build = (count) => {
        if (count % 2 === 0) return [];
        if (count === 1) return [new TreeNode(0)];
        if (memo.has(count)) return memo.get(count);

        const out = [];
        for (let leftSize = 1; leftSize <= count - 2; leftSize += 2) {
            const lefts = build(leftSize);
            const rights = build(count - 1 - leftSize);
            for (const l of lefts) {
                for (const r of rights) {
                    out.push(new TreeNode(0, l, r));
                }
            }
        }
        memo.set(count, out);
        return out;
    };

    return build(n);
};
