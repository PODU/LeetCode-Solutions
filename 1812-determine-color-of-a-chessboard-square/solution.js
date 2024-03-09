/**
 * @param {string} coordinates
 * @return {boolean}
 */
var squareIsWhite = function(coordinates) {
    const col = coordinates.charCodeAt(0) - 97;
    const row = coordinates.charCodeAt(1) - 49; // '1' -> 0
    return (col + row) % 2 === 1;
};
