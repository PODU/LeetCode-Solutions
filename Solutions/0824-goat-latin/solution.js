/**
 * @param {string} sentence
 * @return {string}
 */
var toGoatLatin = function(sentence) {
  const vowels = new Set(['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U']);
  const words = sentence.split(' ');

  for (let i = 0; i < words.length; i++) {
    let w = words[i];
    if (!vowels.has(w[0])) {
      w = w.slice(1) + w[0];
    }
    words[i] = w + 'ma' + 'a'.repeat(i + 1);
  }

  return words.join(' ');
};
