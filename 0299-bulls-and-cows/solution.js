/**
 * @param {string} secret
 * @param {string} guess
 * @return {string}
 */
var getHint = function(secret, guess) {
  var bulls = 0;
  var s = new Array(10).fill(0);
  var g = new Array(10).fill(0);

  for (var i = 0; i < secret.length; i++) {
    if (secret[i] === guess[i]) {
      bulls++;
    } else {
      s[secret.charCodeAt(i) - 48]++;
      g[guess.charCodeAt(i) - 48]++;
    }
  }

  var cows = 0;
  for (var d = 0; d < 10; d++) {
    cows += Math.min(s[d], g[d]);
  }

  return bulls + 'A' + cows + 'B';
};
