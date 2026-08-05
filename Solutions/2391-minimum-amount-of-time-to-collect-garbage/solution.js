/**
 * @param {string[]} garbage
 * @param {number[]} travel
 * @return {number}
 */
var garbageCollection = function(garbage, travel) {
    // prefix travel distance to reach each house
    const prefix = new Array(garbage.length).fill(0);
    for (let i = 1; i < garbage.length; i++) prefix[i] = prefix[i - 1] + travel[i - 1];

    let total = 0;
    const last = { M: 0, P: 0, G: 0 };
    for (let i = 0; i < garbage.length; i++) {
        total += garbage[i].length; // one minute per unit
        for (const ch of garbage[i]) last[ch] = i;
    }
    for (const ch of ['M', 'P', 'G']) total += prefix[last[ch]];
    return total;
};
