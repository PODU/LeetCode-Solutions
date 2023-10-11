/**
 * @param {string[][]} paths
 * @return {string}
 */
var destCity = function(paths) {
    const sources = new Set(paths.map(([from]) => from));
    for (const [, to] of paths) {
        if (!sources.has(to)) return to;
    }
    return '';
};
