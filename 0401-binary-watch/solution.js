/**
 * @param {number} turnedOn
 * @return {string[]}
 */
var readBinaryWatch = function(turnedOn) {
  const popcount = (x) => {
    let c = 0;
    while (x) {
      x &= x - 1;
      c++;
    }
    return c;
  };

  const result = [];
  for (let h = 0; h < 12; h++) {
    for (let m = 0; m < 60; m++) {
      if (popcount(h) + popcount(m) === turnedOn) {
        result.push(`${h}:${m.toString().padStart(2, '0')}`);
      }
    }
  }
  return result;
};
