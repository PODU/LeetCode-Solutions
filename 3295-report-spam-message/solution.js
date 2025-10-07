/**
 * @param {string[]} message
 * @param {string[]} bannedWords
 * @return {boolean}
 */
var reportSpam = function (message, bannedWords) {
  const banned = new Set(bannedWords);
  let cnt = 0;
  for (const w of message) {
    if (banned.has(w)) { if (++cnt === 2) return true; }
  }
  return false;
};
