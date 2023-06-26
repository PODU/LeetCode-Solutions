/**
 * @param {string} date
 * @return {number}
 */
// sum month lengths with a leap-year February adjustment
var dayOfYear = function(date) {
    const [y, m, d] = date.split('-').map(Number);
    const lengths = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    const leap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
    if (leap) lengths[1] = 29;

    let day = d;
    for (let i = 0; i < m - 1; i++) day += lengths[i];
    return day;
};
