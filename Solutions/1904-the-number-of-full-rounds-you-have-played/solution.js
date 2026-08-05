/**
 * @param {string} loginTime
 * @param {string} logoutTime
 * @return {number}
 */
// convert both times to minutes. A round is fully played only if you
var numberOfRounds = function(loginTime, logoutTime) {
    const toMin = (t) => parseInt(t.slice(0, 2), 10) * 60 + parseInt(t.slice(3), 10);
    let start = toMin(loginTime), end = toMin(logoutTime);
    if (end < start) end += 24 * 60;
    start = Math.ceil(start / 15) * 15;
    end = Math.floor(end / 15) * 15;
    return Math.max(0, (end - start) / 15);
};
