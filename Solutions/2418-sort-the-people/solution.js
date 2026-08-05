/**
 * @param {string[]} names
 * @param {number[]} heights
 * @return {string[]}
 */
// pair each name with its height, sort the pairs by height descending, and return
var sortPeople = function(names, heights) {
    return names
        .map((name, i) => [heights[i], name])
        .sort((a, b) => b[0] - a[0])
        .map(([, name]) => name);
};
