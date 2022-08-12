/**
 * @param {string} input
 * @return {number}
 */
// split the input on '\n'
var lengthLongestPath = function(input) {
    const lines = input.split('\n');
    const lens = [0]; // lens[0] = 0 (root has no leading path)
    let max = 0;
    for (const line of lines) {
        let depth = 0;
        while (depth < line.length && line[depth] === '\t') depth++;
        const name = line.slice(depth);
        const nameLen = name.length;
        if (name.indexOf('.') !== -1) {
            // file: full path = accumulated prefix + this file's name
            max = Math.max(max, lens[depth] + nameLen);
        } else {
            lens[depth + 1] = lens[depth] + nameLen + 1;
        }
    }
    return max;
};
