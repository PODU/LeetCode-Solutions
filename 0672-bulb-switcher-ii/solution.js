/**
 * @param {number} n
 * @param {number} presses
 * @return {number}
 */
var flipLights = function(n, presses) {
    const m = Math.min(n, 6);
    const states = new Set();
    for (let mask = 0; mask < 16; mask++) {
        const b0 = mask & 1; // flip all
        const b1 = (mask >> 1) & 1; // flip even positions (1-indexed)
        const b2 = (mask >> 2) & 1; // flip odd positions
        const b3 = (mask >> 3) & 1; // flip positions 3k+1
        const count = b0 + b1 + b2 + b3;
        if (count > presses) continue;
        if ((presses - count) % 2 !== 0) continue; // remaining presses must pair off
        let state = 0;
        for (let i = 1; i <= m; i++) {
            let on = 1; // all bulbs start on
            if (b0) on ^= 1;
            if (b1 && i % 2 === 0) on ^= 1;
            if (b2 && i % 2 === 1) on ^= 1;
            if (b3 && i % 3 === 1) on ^= 1;
            state = (state << 1) | on;
        }
        states.add(state);
    }
    return states.size;
};
