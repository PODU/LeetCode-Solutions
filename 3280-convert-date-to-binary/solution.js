// split into year/month/day and print each in binary (no leading zeros)
/**
 * @param {string} date
 * @return {string}
 */
var convertDateToBinary = function (date) {
  return date.split('-').map(p => parseInt(p, 10).toString(2)).join('-');
};
