/**
 * @param {number[]} cells
 * @param {number} n
 * @return {number[]}
 */
var prisonAfterNDays = function(cells, n) {
    const step = (state) => {
        const next = new Array(8).fill(0);
        for (let i = 1; i < 7; i++) {
            next[i] = state[i - 1] === state[i + 1] ? 1 : 0;
        }
        return next;
    };

    const seen = new Map(); // state string -> day index it appeared
    let state = cells.slice();
    let day = 0;

    while (day < n) {
        const key = state.join('');
        if (seen.has(key)) {
            const cycle = day - seen.get(key);
            const remaining = (n - day) % cycle;
            for (let i = 0; i < remaining; i++) state = step(state);
            return state;
        }
        seen.set(key, day);
        state = step(state);
        day++;
    }
    return state;
};
