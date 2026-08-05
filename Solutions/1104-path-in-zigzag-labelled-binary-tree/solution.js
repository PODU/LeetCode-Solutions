/**
 * @param {number} label
 * @return {number[]}
 */
// in a normal tree the parent is floor(label / 2). With zigzag,
var pathInZigZagTree = function(label) {
    const path = [];
    let level = Math.floor(Math.log2(label));

    while (label >= 1) {
        path.push(label);
        // mirror within the level, then take the normal parent
        const levelMin = 1 << level;
        const levelMax = (1 << (level + 1)) - 1;
        label = Math.floor((levelMin + levelMax - label) / 2);
        level--;
    }
    return path.reverse();
};
