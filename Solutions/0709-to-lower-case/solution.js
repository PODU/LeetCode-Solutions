/**
 * @param {string} s
 * @return {string}
 */
var toLowerCase = function (s) {
  var result = "";
  for (var i = 0; i < s.length; i++) {
    var code = s.charCodeAt(i);
    if (code >= 65 && code <= 90) {
      result += String.fromCharCode(code + 32);
    } else {
      result += s[i];
    }
  }
  return result;
};
