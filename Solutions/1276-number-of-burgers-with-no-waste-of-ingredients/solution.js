/**
 * @param {number} tomatoSlices
 * @param {number} cheeseSlices
 * @return {number[]}
 */
// solve 4x + 2y = tomato, x + y = cheese:
var numOfBurgers = function(tomatoSlices, cheeseSlices) {
    const doubled = tomatoSlices - 2 * cheeseSlices;
    if (doubled < 0 || doubled % 2 !== 0) return [];
    const jumbo = doubled / 2;
    const small = cheeseSlices - jumbo;
    return small < 0 ? [] : [jumbo, small];
};
