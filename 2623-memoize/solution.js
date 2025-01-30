/**
 * @param {Function} fn
 * @return {Function}
 */
// wrap fn so results are cached by a serialization of the argument list. On a repeat call
function memoize(fn) {
    const cache = new Map();
    return function(...args) {
        const key = JSON.stringify(args);
        if (cache.has(key)) return cache.get(key);
        const result = fn(...args);
        cache.set(key, result);
        return result;
    };
}
