/**
 * @param {number} n
 * @param {string[]} logs
 * @return {number[]}
 */
var exclusiveTime = function(n, logs) {
  const result = new Array(n).fill(0);
  const stack = [];
  let prev = 0;

  for (const log of logs) {
    const firstColon = log.indexOf(':');
    const secondColon = log.indexOf(':', firstColon + 1);

    const id = Number(log.slice(0, firstColon));
    const type = log.slice(firstColon + 1, secondColon);
    const timestamp = Number(log.slice(secondColon + 1));

    if (type === 'start') {
      if (stack.length > 0) {
        result[stack[stack.length - 1]] += timestamp - prev;
      }
      stack.push(id);
      prev = timestamp;
    } else {
      const finishedId = stack.pop();
      result[finishedId] += timestamp - prev + 1;
      prev = timestamp + 1;
    }
  }

  return result;
};
