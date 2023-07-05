/**
 * @param {number[]} distance
 * @param {number} start
 * @param {number} destination
 * @return {number}
 */
var distanceBetweenBusStops = function(distance, start, destination) {
    let lo = Math.min(start, destination);
    let hi = Math.max(start, destination);

    let forward = 0;
    let total = 0;
    for (let i = 0; i < distance.length; i++) {
        total += distance[i];
        if (i >= lo && i < hi) forward += distance[i];
    }
    return Math.min(forward, total - forward);
};
