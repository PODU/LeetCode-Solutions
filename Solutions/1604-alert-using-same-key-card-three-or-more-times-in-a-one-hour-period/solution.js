/**
 * @param {string[]} keyName
 * @param {string[]} keyTime
 * @return {string[]}
 */
// group access minutes per worker, sort, and slide a window of three;
var alertNames = function(keyName, keyTime) {
    const byName = new Map();
    for (let i = 0; i < keyName.length; i++) {
        const min = parseInt(keyTime[i].slice(0, 2), 10) * 60 + parseInt(keyTime[i].slice(3), 10);
        if (!byName.has(keyName[i])) byName.set(keyName[i], []);
        byName.get(keyName[i]).push(min);
    }
    const res = [];
    for (const [name, times] of byName) {
        times.sort((a, b) => a - b);
        for (let i = 2; i < times.length; i++) {
            if (times[i] - times[i - 2] <= 60) { res.push(name); break; }
        }
    }
    return res.sort();
};
