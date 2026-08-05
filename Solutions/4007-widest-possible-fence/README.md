# 4007. Widest Possible Fence

**Difficulty:** Medium
**Topics:** Array, Hash Table, Counting
**Link:** https://leetcode.com/problems/widest-possible-fence/

## Problem

For height H: width = cnt[H] + sum over value pairs v<w, v+w=H of min(cnt[v],cnt[w]) + floor(cnt[H/2]/2) - disjoint groups. Accumulate pair contributions over O(D^2) distinct-value pairs into a sum-keyed map. O(D^2).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
