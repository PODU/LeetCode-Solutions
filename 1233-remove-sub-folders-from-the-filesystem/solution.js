/**
 * @param {string[]} folder
 * @return {string[]}
 */
var removeSubfolders = function(folder) {
    folder.sort();
    const out = [];
    for (const f of folder) {
        if (out.length === 0 || !f.startsWith(out[out.length - 1] + '/')) {
            out.push(f);
        }
    }
    return out;
};
