// directly simulate: repeatedly replace with pairwise (a+b)%10 until two digits remain (n<=100)
/**
 * @param {string} s
 * @return {boolean}
 */
var hasSameDigits = function (s) {
  let a = [];
  for (let i = 0; i < s.length; i++) a.push(s.charCodeAt(i) - 48);
  while (a.length > 2) {
    const b = [];
    for (let i = 0; i + 1 < a.length; i++) b.push((a[i] + a[i + 1]) % 10);
    a = b;
  }
  return a[0] === a[1];
};
