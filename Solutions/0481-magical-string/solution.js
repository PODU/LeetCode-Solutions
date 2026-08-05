/**
 * @param {number} n
 * @return {number}
 */
var magicalString = function (n) {
  if (n <= 0) return 0;
  if (n <= 3) return 1;

  var s = [1, 2, 2];
  var i = 2; // pointer to the run length being read
  var val = 1; // value of the run currently being appended

  while (s.length < n) {
    var runLen = s[i];
    for (var j = 0; j < runLen && s.length < n; j++) s.push(val);
    val = val === 1 ? 2 : 1;
    i++;
  }

  var ones = 0;
  for (var x = 0; x < n; x++) if (s[x] === 1) ones++;
  return ones;
};
