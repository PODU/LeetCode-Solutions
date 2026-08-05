/**
 * @param {number} target
 * @param {number[]} position
 * @param {number[]} speed
 * @return {number}
 */
// sort cars by position descending. Compute each car's arrival time
var carFleet = function(target, position, speed) {
    const n = position.length;
    const order = Array.from({ length: n }, (_, i) => i)
        .sort((a, b) => position[b] - position[a]);

    let fleets = 0;
    let fleetTime = -1;
    for (const i of order) {
        const t = (target - position[i]) / speed[i];
        if (t > fleetTime) {
            fleets++;
            fleetTime = t;
        }
    }
    return fleets;
};
