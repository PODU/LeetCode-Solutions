/**
 * @param {number[]} candyType
 * @return {number}
 */
var distributeCandies = function(candyType) {
    const distinct = new Set(candyType).size;
    return Math.min(distinct, candyType.length / 2);
};
