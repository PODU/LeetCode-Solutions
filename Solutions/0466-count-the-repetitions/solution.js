/**
 * @param {string} s1
 * @param {number} n1
 * @param {string} s2
 * @param {number} n2
 * @return {number}
 */
var getMaxRepetitions = function(s1, n1, s2, n2) {
    if (n1 === 0) return 0;

    const len2 = s2.length;
    // for each s2 index value, the first block at which it appeared and the
    // cumulative s2 count at that point
    const blockAtIndex = new Array(len2).fill(-1);
    const countAtIndex = new Array(len2).fill(0);

    let s2Index = 0; // current position inside s2
    let s2Count = 0; // number of full s2 completions so far
    let block = 0; // number of s1 blocks consumed

    while (block < n1) {
        for (let i = 0; i < s1.length; i++) {
            if (s1[i] === s2[s2Index]) {
                s2Index++;
                if (s2Index === len2) {
                    s2Index = 0;
                    s2Count++;
                }
            }
        }
        block++;

        // cycle detection on the s2Index seen at the end of this block
        if (blockAtIndex[s2Index] !== -1) {
            const prevBlock = blockAtIndex[s2Index];
            const prevCount = countAtIndex[s2Index];

            const blocksInCycle = block - prevBlock;
            const countInCycle = s2Count - prevCount;

            const remainingBlocks = n1 - block;
            const cycles = Math.floor(remainingBlocks / blocksInCycle);

            s2Count += cycles * countInCycle;
            block += cycles * blocksInCycle;
            // fall through to finish the tail blocks with normal scanning
            // clear the table so we don't re-trigger fast-forward
            blockAtIndex.fill(-1);
        } else {
            blockAtIndex[s2Index] = block;
            countAtIndex[s2Index] = s2Count;
        }
    }

    return Math.floor(s2Count / n2);
};
