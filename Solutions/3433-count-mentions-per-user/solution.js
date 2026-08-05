// process events in timestamp order; on ties OFFLINE is handled before MESSAGE (a user who goes
// time <= t; otherwise parse the id<num> tokens. O((n log n) + n*users)
/**
 * @param {number} numberOfUsers
 * @param {string[][]} events
 * @return {number[]}
 */
var countMentions = function (numberOfUsers, events) {
  const ev = events.slice().sort((a, b) => {
    const ta = +a[1], tb = +b[1];
    if (ta !== tb) return ta - tb;
    const oa = a[0] === 'OFFLINE' ? 0 : 1, ob = b[0] === 'OFFLINE' ? 0 : 1;
    return oa - ob;
  });
  const mentions = new Array(numberOfUsers).fill(0);
  const onlineAt = new Array(numberOfUsers).fill(0); // time user is online again (<=t means online)
  for (const e of ev) {
    const t = +e[1];
    if (e[0] === 'OFFLINE') {
      onlineAt[+e[2]] = t + 60;
    } else {
      const s = e[2];
      if (s === 'ALL') { for (let i = 0; i < numberOfUsers; i++) mentions[i]++; }
      else if (s === 'HERE') { for (let i = 0; i < numberOfUsers; i++) if (onlineAt[i] <= t) mentions[i]++; }
      else { for (const tok of s.split(' ')) mentions[+tok.slice(2)]++; }
    }
  }
  return mentions;
};
