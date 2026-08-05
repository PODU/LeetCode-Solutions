/**
 * @param {number} n
 * @param {number[][]} reservedSeats
 * @return {number}
 */
var maxNumberOfFamilies = function(n, reservedSeats) {
    const rows = new Map();
    for (const [row, seat] of reservedSeats) {
        rows.set(row, (rows.get(row) || 0) | (1 << seat));
    }

    const LEFT = 0b0000111100; // seats 2-5
    const MIDDLE = 0b0011110000; // seats 4-7
    const RIGHT = 0b1111000000; // seats 6-9

    let families = 2 * (n - rows.size);
    for (const mask of rows.values()) {
        const left = (mask & LEFT) === 0;
        const middle = (mask & MIDDLE) === 0;
        const right = (mask & RIGHT) === 0;
        if (left && right) families += 2;
        else if (left || middle || right) families += 1;
    }
    return families;
};
