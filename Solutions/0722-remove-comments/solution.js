/**
 * @param {string[]} source
 * @return {string[]}
 */
// character-by-character state machine over the source joined by implicit newlines
var removeComments = function(source) {
  const result = [];
  let line = '';
  let inBlock = false;

  for (let s = 0; s < source.length; s++) {
    const str = source[s];
    const len = str.length;
    for (let i = 0; i < len; i++) {
      if (inBlock) {
        if (str[i] === '*' && i + 1 < len && str[i + 1] === '/') {
          inBlock = false;
          i++;
        }
      } else {
        if (str[i] === '/' && i + 1 < len && str[i + 1] === '/') {
          break; // line comment: skip rest of this source line
        } else if (str[i] === '/' && i + 1 < len && str[i + 1] === '*') {
          inBlock = true;
          i++;
        } else {
          line += str[i];
        }
      }
    }
    // end of source line: flush if not in a block and something was built
    if (!inBlock && line.length > 0) {
      result.push(line);
      line = '';
    }
  }

  return result;
};
