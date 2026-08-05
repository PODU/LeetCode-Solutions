/**
 * @param {string} date
 * @return {string}
 */
// split, map month abbreviation, zero-pad day
var reformatDate = function(date) {
    const MONTHS = { Jan: '01', Feb: '02', Mar: '03', Apr: '04', May: '05', Jun: '06',
                     Jul: '07', Aug: '08', Sep: '09', Oct: '10', Nov: '11', Dec: '12' };
    const [day, mon, year] = date.split(' ');
    const d = day.replace(/\D/g, '').padStart(2, '0');
    return `${year}-${MONTHS[mon]}-${d}`;
};
