/**
 * @param {number[]} row
 * @return {number}
 */
var minSwapsCouples = function(row) {
    const couples = row.length / 2;
    const parent = new Array(couples);
    for (let i = 0; i < couples; i++) parent[i] = i;

    function find(x) {
        while (parent[x] !== x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    let components = couples;
    for (let i = 0; i < row.length; i += 2) {
        const a = find(Math.floor(row[i] / 2));
        const b = find(Math.floor(row[i + 1] / 2));
        if (a !== b) {
            parent[a] = b;
            components--;
        }
    }

    return couples - components;
};
