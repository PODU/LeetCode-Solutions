/**
 * @param {string} columnTitle
 * @return {number}
 */
// bijective base-26 to decimal (A=1..Z=26)
var titleToNumber = function(columnTitle) {
  let result = 0;

  for (let i = 0; i < columnTitle.length; i++) {
    result = result * 26 + (columnTitle.charCodeAt(i) - 64);
  }

  return result;
};
