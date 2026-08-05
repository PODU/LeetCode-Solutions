/**
 * @param {string} croakOfFrogs
 * @return {number}
 */
var minNumberOfFrogs = function(croakOfFrogs) {
    const stageOf = { c: 0, r: 1, o: 2, a: 3, k: 4 };
    const stages = new Array(5).fill(0); // frogs having just said this letter
    let active = 0;
    let peak = 0;

    for (const ch of croakOfFrogs) {
        const s = stageOf[ch];
        if (s === undefined) return -1;
        if (s === 0) {
            stages[0]++;
            active++;
            peak = Math.max(peak, active);
        } else {
            if (stages[s - 1] === 0) return -1;
            stages[s - 1]--;
            stages[s]++;
            if (s === 4) {
                stages[4]--;
                active--;
            }
        }
    }
    return active === 0 ? peak : -1;
};
