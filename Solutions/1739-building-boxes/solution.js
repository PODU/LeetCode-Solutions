/**
 * @param {number} n
 * @return {number}
 */
// the densest packing is a corner staircase. Using floor rows
var minimumBoxes = function(n) {
    let t = 0, tetra = 0, floor = 0;
    while (tetra + ((t + 1) * (t + 2)) / 2 <= n) {
        t++;
        tetra += (t * (t + 1)) / 2;   // triangular number of row t
        floor += t; // this layer adds t floor boxes
    }
    let remaining = n - tetra;
    if (remaining > 0) {
        let x = 0, supported = 0;
        while (supported < remaining) { x++; supported += x; }
        floor += x;
    }
    return floor;
};
