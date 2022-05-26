/**
 * @param {number} columnNumber
 * @return {string}
 */
// bijective base-26 conversion (A=1..Z=26, no zero digit)
var convertToTitle = function(columnNumber) {
  let result = '';

  while (columnNumber > 0) {
    columnNumber--;
    result = String.fromCharCode(65 + (columnNumber % 26)) + result;
    columnNumber = Math.floor(columnNumber / 26);
  }

  return result;
};
