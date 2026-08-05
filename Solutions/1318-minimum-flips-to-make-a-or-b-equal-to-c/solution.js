/**
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number}
 */
// per bit — c=1 needs one flip if both a,b are 0; c=0 needs a
var minFlips = function(a, b, c) {
    let flips = 0;
    for (let bit = 0; bit < 31; bit++) {
        const ba = (a >> bit) & 1;
        const bb = (b >> bit) & 1;
        const bc = (c >> bit) & 1;
        if (bc === 1) {
            if (ba === 0 && bb === 0) flips++;
        } else {
            flips += ba + bb;
        }
    }
    return flips;
};
