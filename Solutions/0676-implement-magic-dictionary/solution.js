// group dictionary words by length. For a query, scan every stored

var MagicDictionary = function () {
  /** @type {Map<number, string[]>} length -> words of that length */
  this.byLength = new Map();
};

/**
 * @param {string[]} dictionary
 * @return {void}
 */
MagicDictionary.prototype.buildDict = function (dictionary) {
  this.byLength = new Map();
  for (const word of dictionary) {
    const len = word.length;
    if (!this.byLength.has(len)) this.byLength.set(len, []);
    this.byLength.get(len).push(word);
  }
};

/**
 * @param {string} searchWord
 * @return {boolean}
 */
MagicDictionary.prototype.search = function (searchWord) {
  const candidates = this.byLength.get(searchWord.length);
  if (!candidates) return false;
  for (const word of candidates) {
    let diff = 0;
    for (let i = 0; i < word.length && diff <= 1; i++) {
      if (word[i] !== searchWord[i]) diff++;
    }
    if (diff === 1) return true;
  }
  return false;
};

