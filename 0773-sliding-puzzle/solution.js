/**
 * @param {number[][]} board
 * @return {number}
 */
// model each configuration of the 2x3 board as a 6-character string
var slidingPuzzle = function(board) {
    const adj = [
        [1, 3],
        [0, 2, 4],
        [1, 5],
        [0, 4],
        [1, 3, 5],
        [2, 4]
    ];
    const target = "123450";
    const start = board[0].join('') + board[1].join('');
    if (start === target) return 0;

    const visited = new Set([start]);
    let queue = [start];
    let moves = 0;

    while (queue.length > 0) {
        const next = [];
        for (const state of queue) {
            const zero = state.indexOf('0');
            for (const nb of adj[zero]) {
                const chars = state.split('');
                chars[zero] = chars[nb];
                chars[nb] = '0';
                const neighbor = chars.join('');
                if (neighbor === target) return moves + 1;
                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    next.push(neighbor);
                }
            }
        }
        queue = next;
        moves++;
    }
    return -1;
};
