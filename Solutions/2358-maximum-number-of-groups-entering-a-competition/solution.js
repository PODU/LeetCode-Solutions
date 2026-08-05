/**
 * @param {number[]} grades
 * @return {number}
 */
var maximumGroups = function(grades) {
    const n = grades.length;
    let g = 0;
    while ((g + 1) * (g + 2) / 2 <= n) g++;
    return g;
};
