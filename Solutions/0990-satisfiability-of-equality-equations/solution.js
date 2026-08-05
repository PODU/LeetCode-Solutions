/**
 * @param {string[]} equations
 * @return {boolean}
 */
var equationsPossible = function(equations) {
    const parent = Array.from({ length: 26 }, (_, i) => i);
    const find = (x) => {
        while (parent[x] !== x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    };

    for (const eq of equations) {
        if (eq[1] === '=') {
            const a = find(eq.charCodeAt(0) - 97);
            const b = find(eq.charCodeAt(3) - 97);
            if (a !== b) parent[a] = b;
        }
    }
    for (const eq of equations) {
        if (eq[1] === '!') {
            if (find(eq.charCodeAt(0) - 97) === find(eq.charCodeAt(3) - 97)) {
                return false;
            }
        }
    }
    return true;
};
