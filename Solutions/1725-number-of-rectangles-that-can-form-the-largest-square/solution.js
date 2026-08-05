/**
 * @param {number[][]} rectangles
 * @return {number}
 */
var countGoodRectangles = function(rectangles) {
    let best = 0, count = 0;
    for (const [l, w] of rectangles) {
        const side = Math.min(l, w);
        if (side > best) { best = side; count = 1; }
        else if (side === best) count++;
    }
    return count;
};
