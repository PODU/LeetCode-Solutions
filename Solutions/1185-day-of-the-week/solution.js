/**
 * @param {number} day
 * @param {number} month
 * @param {number} year
 * @return {string}
 */
// zeller's congruence (Jan/Feb counted as months 13/14 of the
var dayOfTheWeek = function(day, month, year) {
    const names = ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    if (month < 3) {
        month += 12;
        year--;
    }
    const k = year % 100;
    const j = Math.floor(year / 100);
    const h = (day + Math.floor(13 * (month + 1) / 5) + k + Math.floor(k / 4) +
               Math.floor(j / 4) + 5 * j) % 7;
    return names[h];
};
