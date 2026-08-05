/**
 * @param {string} senate
 * @return {string}
 */
// keep two queues holding the indices of Radiant ('R') and Dire ('D') senators
var predictPartyVictory = function(senate) {
    const n = senate.length;
    const radiant = [];
    const dire = [];

    for (let i = 0; i < n; i++) {
        if (senate[i] === 'R') radiant.push(i);
        else dire.push(i);
    }

    let r = 0, d = 0; // front pointers used as queue heads
    while (r < radiant.length && d < dire.length) {
        const ri = radiant[r++];
        const di = dire[d++];
        if (ri < di) radiant.push(ri + n);
        else dire.push(di + n);
    }

    return r < radiant.length ? 'Radiant' : 'Dire';
};
