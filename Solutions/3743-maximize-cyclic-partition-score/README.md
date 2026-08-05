# 3743. Maximize Cyclic Partition Score

**Difficulty:** Hard
**Topics:** Array, Dynamic Programming
**Link:** https://leetcode.com/problems/maximize-cyclic-partition-score/

## Problem

Sum of ranges = choose per arc a +element (its max) and a -element (its min). Reduced label sequence around the circle must tile into adjacent (+,-) dominoes, one per arc (zero-range arcs can always be merged away). Linear DP over positions with states: no-wrap {L0, L+, L-} and wrap {A, Ba0, Ba+, Ba-, Ca} where the wrap domino pairs the first label l1 (sign a) with the last label (sign -a). O(n*k*states).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
