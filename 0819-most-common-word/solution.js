/**
 * @param {string} paragraph
 * @param {string[]} banned
 * @return {string}
 */
var mostCommonWord = function(paragraph, banned) {
  const bannedSet = new Set(banned.map(w => w.toLowerCase()));
  const counts = new Map();

  let best = '';
  let bestCount = 0;

  for (const word of paragraph.toLowerCase().split(/[^a-z]+/)) {
    if (word === '' || bannedSet.has(word)) continue;
    const c = (counts.get(word) || 0) + 1;
    counts.set(word, c);
    if (c > bestCount) {
      bestCount = c;
      best = word;
    }
  }

  return best;
};
