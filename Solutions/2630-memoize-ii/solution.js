/**
 * @param {Function} fn
 * @return {Function}
 */
function memoize(fn) {
    const root = new Map();
    const RESULT = Symbol('result');
    return function(...args) {
        let node = root;
        for (const a of args) {
            if (!node.has(a)) node.set(a, new Map());
            node = node.get(a);
        }
        if (node.has(RESULT)) return node.get(RESULT);
        const value = fn(...args);
        node.set(RESULT, value);
        return value;
    };
}
