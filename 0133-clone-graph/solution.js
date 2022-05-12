/**
 * @param {_Node} node
 * @return {_Node}
 */
var cloneGraph = function(node) {
    if (node === null) return null;

    const cloned = new Map();

    const dfs = (original) => {
        const existing = cloned.get(original);
        if (existing !== undefined) return existing;

        const copy = new _Node(original.val);
        cloned.set(original, copy);

        for (const neighbor of original.neighbors) {
            copy.neighbors.push(dfs(neighbor));
        }
        return copy;
    };

    return dfs(node);
};
