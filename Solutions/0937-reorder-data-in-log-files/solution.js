/**
 * @param {string[]} logs
 * @return {string[]}
 */
// stable sort with a comparator that classifies each log by its
var reorderLogFiles = function(logs) {
    const split = (log) => {
        const sp = log.indexOf(' ');
        return [log.slice(0, sp), log.slice(sp + 1)];
    };
    const isDigitLog = (content) => content[0] >= '0' && content[0] <= '9';

    return logs.slice().sort((a, b) => {
        const [idA, contentA] = split(a);
        const [idB, contentB] = split(b);
        const digA = isDigitLog(contentA);
        const digB = isDigitLog(contentB);
        if (digA && digB) return 0; // stable: keep original order
        if (digA) return 1;
        if (digB) return -1;
        if (contentA !== contentB) return contentA < contentB ? -1 : 1;
        return idA < idB ? -1 : idA > idB ? 1 : 0;
    });
};
