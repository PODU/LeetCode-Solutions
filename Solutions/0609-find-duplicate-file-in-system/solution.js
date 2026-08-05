/**
 * @param {string[]} paths
 * @return {string[][]}
 */
var findDuplicate = function(paths) {
    const byContent = new Map();

    for (const path of paths) {
        const tokens = path.split(' ');
        const dir = tokens[0];

        for (let i = 1; i < tokens.length; i++) {
            const token = tokens[i];
            const open = token.indexOf('(');
            const name = token.slice(0, open);
            const content = token.slice(open + 1, token.length - 1);
            const fullPath = dir + '/' + name;

            let bucket = byContent.get(content);
            if (bucket === undefined) {
                bucket = [];
                byContent.set(content, bucket);
            }
            bucket.push(fullPath);
        }
    }

    const result = [];
    for (const bucket of byContent.values()) {
        if (bucket.length >= 2) result.push(bucket);
    }
    return result;
};
