// first (camelCase), join them behind a '#', and truncate the whole tag to 100 characters. The input is
// only letters and spaces, so no other character-stripping is needed
/**
 * @param {string} caption
 * @return {string}
 */
var generateTag = function (caption) {
  const words = caption.split(/\s+/).filter((w) => w.length > 0);
  let tag = '#';
  for (let i = 0; i < words.length; i++) {
    const lw = words[i].toLowerCase();
    tag += i === 0 ? lw : lw[0].toUpperCase() + lw.slice(1);
  }
  return tag.slice(0, 100);
};
