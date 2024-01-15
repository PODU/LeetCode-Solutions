/**
 * @param {string} command
 * @return {string}
 */
// replace "()" with "o" and "(al)" with "al", keeping "G"
var interpret = function(command) {
    return command.replace(/\(\)/g, 'o').replace(/\(al\)/g, 'al');
};
