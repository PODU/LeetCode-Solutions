/**
 * @param {character[]} chars
 * @return {number}
 */
var compress = function(chars) {
  let write = 0;
  let read = 0;
  const n = chars.length;

  while (read < n) {
    const ch = chars[read];
    let count = 0;
    while (read < n && chars[read] === ch) {
      read++;
      count++;
    }
    chars[write++] = ch;
    if (count > 1) {
      for (const digit of String(count)) {
        chars[write++] = digit;
      }
    }
  }
  return write;
};
