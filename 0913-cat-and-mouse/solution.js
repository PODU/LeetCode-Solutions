/**
 * @param {number[][]} graph
 * @return {number}
 */
var catMouseGame = function(graph) {
    const n = graph.length;
    const DRAW = 0, MOUSE = 1, CAT = 2;
    const MOUSE_TURN = 0, CAT_TURN = 1;

    const id = (m, c, t) => (m * n + c) * 2 + t;

    const color = new Uint8Array(n * n * 2); // DRAW initially
    const degree = new Uint8Array(n * n * 2); // remaining unexplored moves

    for (let m = 0; m < n; m++) {
        for (let c = 0; c < n; c++) {
            degree[id(m, c, MOUSE_TURN)] = graph[m].length;
            // cat cannot move to node 0
            degree[id(m, c, CAT_TURN)] = graph[c].length - (graph[c].includes(0) ? 1 : 0);
        }
    }

    const queue = [];
    for (let c = 1; c < n; c++) {
        for (let t = 0; t < 2; t++) {
            color[id(0, c, t)] = MOUSE;
            queue.push([0, c, t]);
            // caught
            color[id(c, c, t)] = CAT;
            queue.push([c, c, t]);
        }
    }

    const parents = (m, c, t) => {
        const out = [];
        if (t === MOUSE_TURN) {
            // previous move was the cat's: cat came from some c2 adjacent to c (c2 != 0)
            for (const c2 of graph[c]) {
                if (c2 !== 0) out.push([m, c2, CAT_TURN]);
            }
        } else {
            // previous move was the mouse's
            for (const m2 of graph[m]) {
                out.push([m2, c, MOUSE_TURN]);
            }
        }
        return out;
    };

    let head = 0;
    while (head < queue.length) {
        const [m, c, t] = queue[head++];
        const result = color[id(m, c, t)];

        for (const [pm, pc, pt] of parents(m, c, t)) {
            const pid = id(pm, pc, pt);
            if (color[pid] !== DRAW) continue;

            const moverWins = (pt === MOUSE_TURN && result === MOUSE) ||
                              (pt === CAT_TURN && result === CAT);
            if (moverWins) {
                color[pid] = result;
                queue.push([pm, pc, pt]);
            } else if (--degree[pid] === 0) {
                color[pid] = pt === MOUSE_TURN ? CAT : MOUSE;
                queue.push([pm, pc, pt]);
            }
        }
    }

    return color[id(1, 2, MOUSE_TURN)];
};
