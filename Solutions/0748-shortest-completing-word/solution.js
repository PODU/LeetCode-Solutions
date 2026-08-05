/**
 * @param {string} licensePlate
 * @param {string[]} words
 * @return {string}
 */
var shortestCompletingWord = function (licensePlate, words) {
  const A = 'a'.charCodeAt(0);
  const need = new Array(26).fill(0);
  for (const ch of licensePlate.toLowerCase()) {
    if (ch >= 'a' && ch <= 'z') need[ch.charCodeAt(0) - A]++;
  }

  const completes = (word) => {
    const have = new Array(26).fill(0);
    for (const ch of word) have[ch.charCodeAt(0) - A]++;
    for (let i = 0; i < 26; i++) {
      if (have[i] < need[i]) return false;
    }
    return true;
  };

  let best = null;
  for (const word of words) {
    if (completes(word) && (best === null || word.length < best.length)) {
      best = word;
    }
  }
  return best;
};
