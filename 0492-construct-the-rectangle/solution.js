/**
 * @param {number} area
 * @return {number[]} [L, W] with L >= W and L - W minimized
 */
var constructRectangle = function(area) {
    let w = Math.floor(Math.sqrt(area));
    while (area % w !== 0) {
        w--;
    }
    return [area / w, w];
};
