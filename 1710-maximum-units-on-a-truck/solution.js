/**
 * @param {number[][]} boxTypes
 * @param {number} truckSize
 * @return {number}
 */
// sort box types by units per box descending, greedily load the
var maximumUnits = function(boxTypes, truckSize) {
    boxTypes.sort((a, b) => b[1] - a[1]);
    let units = 0, remaining = truckSize;
    for (const [count, perBox] of boxTypes) {
        const take = Math.min(count, remaining);
        units += take * perBox;
        remaining -= take;
        if (remaining === 0) break;
    }
    return units;
};
