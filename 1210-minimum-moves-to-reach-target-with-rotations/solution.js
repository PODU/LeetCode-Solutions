/**
 * @param {number[][]} grid
 * @return {number}
 */
// BFS over states (headRow, headCol, orientation) where the head
var minimumMoves = function(grid) {
    const n = grid.length;
    // state: (r, c, o) with o = 0 horizontal (occupies (r,c),(r,c+1)),
    // o = 1 vertical (occupies (r,c),(r+1,c))
    const visited = new Uint8Array(n * n * 2);
    const key = (r, c, o) => (r * n + c) * 2 + o;

    let frontier = [[0, 0, 0]];
    visited[key(0, 0, 0)] = 1;
    let moves = 0;

    const free = (r, c) => r >= 0 && r < n && c >= 0 && c < n && grid[r][c] === 0;

    while (frontier.length > 0) {
        const next = [];
        for (const [r, c, o] of frontier) {
            if (r === n - 1 && c === n - 2 && o === 0) return moves;

            const tryPush = (nr, nc, no) => {
                if (!visited[key(nr, nc, no)]) {
                    visited[key(nr, nc, no)] = 1;
                    next.push([nr, nc, no]);
                }
            };

            if (o === 0) { // horizontal at (r,c),(r,c+1)
                if (free(r, c + 2)) tryPush(r, c + 1, 0); // right
                if (free(r + 1, c) && free(r + 1, c + 1)) {
                    tryPush(r + 1, c, 0); // down
                    tryPush(r, c, 1); // rotate cw
                }
            } else { // vertical at (r,c),(r+1,c)
                if (free(r + 2, c)) tryPush(r + 1, c, 1); // down
                if (free(r, c + 1) && free(r + 1, c + 1)) {
                    tryPush(r, c + 1, 1); // right
                    tryPush(r, c, 0); // rotate ccw
                }
            }
        }
        frontier = next;
        moves++;
    }
    return -1;
};
