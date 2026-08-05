/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var backspaceCompare = function(s, t) {
  let i = s.length - 1;
  let j = t.length - 1;

  const nextValid = (str, k) => {
    let skip = 0;
    while (k >= 0) {
      if (str[k] === '#') {
        skip++;
        k--;
      } else if (skip > 0) {
        skip--;
        k--;
      } else {
        break;
      }
    }
    return k;
  };

  while (i >= 0 || j >= 0) {
    i = nextValid(s, i);
    j = nextValid(t, j);

    if (i < 0 && j < 0) return true;
    if (i < 0 || j < 0) return false;
    if (s[i] !== t[j]) return false;

    i--;
    j--;
  }

  return true;
};
