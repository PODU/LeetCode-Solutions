/**
 * @param {string[]} names
 * @return {string[]}
 */
// map of used names plus, per base name, the next suffix k to try;
var getFolderNames = function(names) {
    const used = new Set();
    const nextK = new Map();
    const res = new Array(names.length);
    for (let i = 0; i < names.length; i++) {
        const name = names[i];
        let assigned;
        if (!used.has(name)) {
            assigned = name;
        } else {
            let k = nextK.get(name) || 1;
            while (used.has(`${name}(${k})`)) k++;
            assigned = `${name}(${k})`;
            nextK.set(name, k + 1);
        }
        used.add(assigned);
        res[i] = assigned;
    }
    return res;
};
