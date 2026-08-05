/**
 * @param {string} password
 * @return {number}
 */
var passwordStrength = function (password) {
  const seen = new Set();
  let score = 0;
  for (const ch of password) {
    if (seen.has(ch)) continue;
    seen.add(ch);
    if (ch >= 'a' && ch <= 'z') score += 1;
    else if (ch >= 'A' && ch <= 'Z') score += 2;
    else if (ch >= '0' && ch <= '9') score += 3;
    else score += 5;
  }
  return score;
};
