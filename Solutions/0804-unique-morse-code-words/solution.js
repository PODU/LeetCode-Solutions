/**
 * @param {string[]} words
 * @return {number}
 */
var uniqueMorseRepresentations = function(words) {
  const MORSE = [
    ".-", "-...", "-.-.", "-..", ".", "..-.", "--.", "....", "..",
    ".---", "-.-", ".-..", "--", "-.", "---", ".--.", "--.-", ".-.",
    "...", "-", "..-", "...-", ".--", "-..-", "-.--", "--.."
  ];
  const A = "a".charCodeAt(0);
  const seen = new Set();
  for (const word of words) {
    let code = "";
    for (let i = 0; i < word.length; i++) {
      code += MORSE[word.charCodeAt(i) - A];
    }
    seen.add(code);
  }
  return seen.size;
};
