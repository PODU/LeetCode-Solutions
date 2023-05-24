/**
 * @param {string} instructions
 * @return {boolean}
 */
// simulate one pass. Bounded iff the robot returns to the origin
var isRobotBounded = function(instructions) {
    let x = 0, y = 0;
    let dir = 0; // 0 N, 1 E, 2 S, 3 W
    const DX = [0, 1, 0, -1];
    const DY = [1, 0, -1, 0];

    for (const ch of instructions) {
        if (ch === 'G') {
            x += DX[dir];
            y += DY[dir];
        } else if (ch === 'L') {
            dir = (dir + 3) % 4;
        } else {
            dir = (dir + 1) % 4;
        }
    }
    return (x === 0 && y === 0) || dir !== 0;
};
