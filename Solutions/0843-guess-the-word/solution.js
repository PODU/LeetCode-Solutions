/**
 * @param {string[]} words
 * @param {{ guess: (word: string) => number }} master
 * @return {void}
 */
var findSecretWord = function(words, master) {
  const match = (a, b) => {
    let c = 0;
    for (let i = 0; i < a.length; i++) {
      if (a[i] === b[i]) c++;
    }
    return c;
  };

  let candidates = words.slice();

  // rather than stopping at a hard-coded 10
  for (let attempt = 0; attempt < 30 && candidates.length > 0; attempt++) {
    let best = candidates[0];
    let bestWorst = Infinity;

    for (const w of candidates) {
      const groups = new Array(7).fill(0);
      for (const other of candidates) {
        groups[match(w, other)]++;
      }
      const worst = Math.max(...groups);
      if (worst < bestWorst) {
        bestWorst = worst;
        best = w;
      }
    }

    const result = master.guess(best);
    if (result === 6) return;

    candidates = candidates.filter(w => w !== best && match(best, w) === result);
  }
};
