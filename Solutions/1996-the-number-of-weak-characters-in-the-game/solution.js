/**
 * @param {number[][]} properties
 * @return {number}
 */
// sort by attack descending, and for equal attack by defense ascending
var numberOfWeakCharacters = function(properties) {
    properties.sort((a, b) => b[0] - a[0] || a[1] - b[1]);
    let maxDef = 0, weak = 0;
    for (const p of properties) {
        if (p[1] < maxDef) weak++;
        else maxDef = p[1];
    }
    return weak;
};
