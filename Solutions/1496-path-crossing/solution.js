/**
 * @param {string} path
 * @return {boolean}
 */
var isPathCrossing = function(path) {
    let x = 0, y = 0;
    const seen = new Set(['0,0']);
    for (const c of path) {
        if (c === 'N') y++;
        else if (c === 'S') y--;
        else if (c === 'E') x++;
        else x--;
        const key = x + ',' + y;
        if (seen.has(key)) return true;
        seen.add(key);
    }
    return false;
};
