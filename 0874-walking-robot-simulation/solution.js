/**
 * @param {number[]} commands
 * @param {number[][]} obstacles
 * @return {number}
 */
var robotSim = function(commands, obstacles) {
    const blocked = new Set(obstacles.map(([x, y]) => x + ',' + y));
    const DX = [0, 1, 0, -1];
    const DY = [1, 0, -1, 0];

    let x = 0, y = 0, dir = 0;
    let best = 0;

    for (const cmd of commands) {
        if (cmd === -2) {
            dir = (dir + 3) % 4; // left
        } else if (cmd === -1) {
            dir = (dir + 1) % 4; // right
        } else {
            for (let s = 0; s < cmd; s++) {
                const nx = x + DX[dir];
                const ny = y + DY[dir];
                if (blocked.has(nx + ',' + ny)) break;
                x = nx;
                y = ny;
            }
            best = Math.max(best, x * x + y * y);
        }
    }
    return best;
};
