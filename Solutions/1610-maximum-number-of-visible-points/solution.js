/**
 * @param {number[][]} points
 * @param {number} angle
 * @param {number[]} location
 * @return {number}
 */
var visiblePoints = function(points, angle, location) {
    const [lx, ly] = location;
    const angles = [];
    let atLocation = 0;
    for (const [x, y] of points) {
        if (x === lx && y === ly) { atLocation++; continue; }
        angles.push(Math.atan2(y - ly, x - lx) * 180 / Math.PI);
    }
    angles.sort((a, b) => a - b);
    const n = angles.length;
    for (let i = 0; i < n; i++) angles.push(angles[i] + 360);
    let best = 0, l = 0;
    for (let r = 0; r < angles.length; r++) {
        while (angles[r] - angles[l] > angle) l++;
        best = Math.max(best, r - l + 1);
    }
    return best + atLocation;
};
