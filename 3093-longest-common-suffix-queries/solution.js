/**
 * @param {string[]} wordsContainer
 * @param {string[]} wordsQuery
 * @return {number[]}
 */
var stringIndices = function (wordsContainer, wordsQuery) {
  const mk = () => ({ ch: new Map(), best: -1, bl: Infinity, bi: Infinity });
  const root = mk();
  const consider = (node, idx, len) => {
    if (len < node.bl || (len === node.bl && idx < node.bi)) { node.bl = len; node.bi = idx; node.best = idx; }
  };
  wordsContainer.forEach((w, idx) => {
    consider(root, idx, w.length);
    let node = root;
    for (let i = w.length - 1; i >= 0; i--) {
      const c = w[i];
      let nx = node.ch.get(c);
      if (!nx) { nx = mk(); node.ch.set(c, nx); }
      node = nx;
      consider(node, idx, w.length);
    }
  });
  return wordsQuery.map(q => {
    let node = root;
    for (let i = q.length - 1; i >= 0; i--) {
      const nx = node.ch.get(q[i]);
      if (!nx) break;
      node = nx;
    }
    return node.best;
  });
};
