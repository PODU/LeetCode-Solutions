/**
 * @param {string} s
 * @param {string[]} words
 * @return {number[]}
 */
var findSubstring = function (s, words) {
  const result = [];
  const wordCount = words.length;
  if (wordCount === 0) return result;
  const wordLen = words[0].length;
  const total = wordCount * wordLen;
  const n = s.length;
  if (n < total) return result;

  const need = new Map();
  for (const w of words) need.set(w, (need.get(w) || 0) + 1);

  for (let offset = 0; offset < wordLen; offset++) {
    let left = offset;
    let count = 0; // words currently matched in the window
    const window = new Map();

    for (let right = offset; right + wordLen <= n; right += wordLen) {
      const word = s.substring(right, right + wordLen);

      if (need.has(word)) {
        window.set(word, (window.get(word) || 0) + 1);
        count++;

        while (window.get(word) > need.get(word)) {
          const leftWord = s.substring(left, left + wordLen);
          window.set(leftWord, window.get(leftWord) - 1);
          count--;
          left += wordLen;
        }

        if (count === wordCount) {
          result.push(left);
          // slide window forward by one word to keep searching
          const leftWord = s.substring(left, left + wordLen);
          window.set(leftWord, window.get(leftWord) - 1);
          count--;
          left += wordLen;
        }
      } else {
        // unknown word: reset the window past it
        window.clear();
        count = 0;
        left = right + wordLen;
      }
    }
  }

  return result;
};
