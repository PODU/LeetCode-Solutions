// A letter is special if its last lowercase occurrence comes before its first
/**
 * @param {string} word
 * @return {number}
 */
var numberOfSpecialChars = function (word) {
  const lastLow = {}, firstUp = {};
  for (let i = 0; i < word.length; i++) {
    const c = word[i];
    if (c >= 'a' && c <= 'z') lastLow[c] = i;
    else { const l = c.toLowerCase(); if (firstUp[l] === undefined) firstUp[l] = i; }
  }
  let cnt = 0;
  for (const c in lastLow) if (firstUp[c] !== undefined && lastLow[c] < firstUp[c]) cnt++;
  return cnt;
};
