/**
 * @param {string[]} bank
 * @return {number}
 */
// empty rows don't matter — beams form between devices on consecutive
var numberOfBeams = function(bank) {
    let prev = 0, total = 0;
    for (const row of bank) {
        let c = 0;
        for (let i = 0; i < row.length; i++) if (row[i] === '1') c++;
        if (c > 0) { total += prev * c; prev = c; }
    }
    return total;
};
