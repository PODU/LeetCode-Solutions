/**
 * @param {string} s
 * @return {string[]}
 */
// slide a length-10 window across the string
var findRepeatedDnaSequences = function(s) {
  const seen = new Set();
  const result = new Set();

  for (let i = 0; i + 10 <= s.length; i++) {
    const seq = s.slice(i, i + 10);
    if (seen.has(seq)) {
      result.add(seq);
    } else {
      seen.add(seq);
    }
  }

  return [...result];
};
