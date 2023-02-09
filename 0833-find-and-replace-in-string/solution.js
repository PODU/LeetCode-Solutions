/**
 * @param {string} s
 * @param {number[]} indices
 * @param {string[]} sources
 * @param {string[]} targets
 * @return {string}
 */
var findReplaceString = function(s, indices, sources, targets) {
    var ops = indices.map(function(index, k) {
        return { index: index, source: sources[k], target: targets[k] };
    });
    ops.sort(function(a, b) { return b.index - a.index; });

    var result = s;
    for (var i = 0; i < ops.length; i++) {
        var op = ops[i];
        if (s.startsWith(op.source, op.index)) {
            result = result.slice(0, op.index) + op.target +
                     result.slice(op.index + op.source.length);
        }
    }
    return result;
};
