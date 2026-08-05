/**
 * @param {number[]} status
 * @param {number[]} candies
 * @param {number[][]} keys
 * @param {number[][]} containedBoxes
 * @param {number[]} initialBoxes
 * @return {number}
 */
var maxCandies = function(status, candies, keys, containedBoxes, initialBoxes) {
    const owned = new Set(initialBoxes);
    const keyed = new Set();
    const opened = new Set();
    let total = 0;
    let progress = true;

    while (progress) {
        progress = false;
        for (const box of owned) {
            if (opened.has(box)) continue;
            if (status[box] === 0 && !keyed.has(box)) continue;
            opened.add(box);
            progress = true;
            total += candies[box];
            for (const k of keys[box]) keyed.add(k);
            for (const b of containedBoxes[box]) owned.add(b);
        }
    }
    return total;
};
