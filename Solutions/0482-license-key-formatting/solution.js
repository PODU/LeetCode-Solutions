/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var licenseKeyFormatting = function (s, k) {
  var chars = s.replace(/-/g, "").toUpperCase();
  var res = [];
  var count = 0;
  for (var i = chars.length - 1; i >= 0; i--) {
    res.push(chars[i]);
    count++;
    if (count === k && i !== 0) {
      res.push("-");
      count = 0;
    }
  }
  return res.reverse().join("");
};
