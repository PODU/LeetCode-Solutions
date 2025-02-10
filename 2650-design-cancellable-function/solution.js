/**
 * @param {Generator} generator
 * @return {[Function, Promise<any>]}
 */
var cancellable = function (generator) {
  let cancel;
  const cancelPromise = new Promise((_, reject) => {
    cancel = () => reject('Cancelled');
  });
  cancelPromise.catch(() => {}); // avoid unhandled rejection

  const promise = (async () => {
    let next = generator.next();
    while (!next.done) {
      try {
        const resolved = await Promise.race([next.value, cancelPromise]);
        next = generator.next(resolved);
      } catch (e) {
        next = generator.throw(e);
      }
    }
    return next.value;
  })();

  return [cancel, promise];
};
