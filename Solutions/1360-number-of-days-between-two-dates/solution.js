/**
 * @param {string} date1
 * @param {string} date2
 * @return {number}
 */
var daysBetweenDates = function(date1, date2) {
    return Math.abs(Date.parse(date1) - Date.parse(date2)) / 86400000;
};
