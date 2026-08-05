/**
 * @param {string[]} words
 * @return {number}
 */
var maxProduct = function(words) {
  const n = words.length;
  const masks = new Array(n).fill(0);
  const lens = new Array(n).fill(0);

  for (let i = 0; i < n; i++) {
    const w = words[i];
    let mask = 0;
    for (let j = 0; j < w.length; j++) {
      mask |= 1 << (w.charCodeAt(j) - 97);
    }
    masks[i] = mask;
    lens[i] = w.length;
  }

  let best = 0;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if ((masks[i] & masks[j]) === 0) {
        const product = lens[i] * lens[j];
        if (product > best) best = product;
      }
    }
  }

  return best;
};
