/**
 * @param {number[]} plants
 * @param {number} capacityA
 * @param {number} capacityB
 * @return {number}
 */
var minimumRefill = function(plants, capacityA, capacityB) {
    let i = 0, j = plants.length - 1, a = capacityA, b = capacityB, refill = 0;
    while (i < j) {
        if (a < plants[i]) { refill++; a = capacityA; }
        a -= plants[i]; i++;
        if (b < plants[j]) { refill++; b = capacityB; }
        b -= plants[j]; j--;
    }
    if (i === j && Math.max(a, b) < plants[i]) refill++;
    return refill;
};
