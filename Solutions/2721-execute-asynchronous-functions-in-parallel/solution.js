// land, reject on the first rejection. (Re-implements Promise.all.)
/**
 * @param {Array<Function>} functions
 * @return {Promise<any>}
 */
var promiseAll = function (functions) {
  return new Promise((resolve, reject) => {
    const results = new Array(functions.length);
    let remaining = functions.length;
    if (remaining === 0) return resolve([]);
    functions.forEach((fn, i) => {
      fn().then(
        (v) => {
          results[i] = v;
          if (--remaining === 0) resolve(results);
        },
        reject,
      );
    });
  });
};
