/**
 * @param {string[]} messages
 * @param {string[]} senders
 * @return {string}
 */
var largestWordCount = function(messages, senders) {
    const cnt = new Map();
    for (let i = 0; i < messages.length; i++) {
        const w = messages[i].split(' ').length;
        cnt.set(senders[i], (cnt.get(senders[i]) || 0) + w);
    }
    let best = '', bestC = -1;
    for (const [name, c] of cnt) {
        if (c > bestC || (c === bestC && name > best)) { bestC = c; best = name; }
    }
    return best;
};
