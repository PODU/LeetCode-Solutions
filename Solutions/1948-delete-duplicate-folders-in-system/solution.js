/**
 * @param {string[][]} paths
 * @return {string[][]}
 */
var deleteDuplicateFolder = function(paths) {
    const root = { children: new Map() };
    for (const p of paths) {
        let cur = root;
        for (const name of p) {
            if (!cur.children.has(name)) cur.children.set(name, { children: new Map() });
            cur = cur.children.get(name);
        }
    }

    const count = new Map();
    const serialize = (node) => {
        if (node.children.size === 0) return '';
        const parts = [];
        for (const [name, child] of node.children) parts.push(name + '(' + serialize(child) + ')');
        parts.sort();
        const s = parts.join('');
        node.sig = s;
        count.set(s, (count.get(s) || 0) + 1);
        return s;
    };
    for (const [, child] of root.children) serialize(child);

    const res = [];
    const collect = (node, path) => {
        for (const [name, child] of node.children) {
            if (child.children.size > 0 && count.get(child.sig) > 1) continue; // marked subtree
            path.push(name);
            res.push(path.slice());
            collect(child, path);
            path.pop();
        }
    };
    collect(root, []);
    return res;
};
