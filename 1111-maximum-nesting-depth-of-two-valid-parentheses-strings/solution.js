/**
 * @param {string} seq
 * @return {number[]}
 */
var maxDepthAfterSplit = function(seq) {
    const out = new Array(seq.length);
    let depth = 0;
    for (let i = 0; i < seq.length; i++) {
        if (seq[i] === '(') {
            depth++;
            out[i] = depth % 2;
        } else {
            out[i] = depth % 2;
            depth--;
        }
    }
    return out;
};
