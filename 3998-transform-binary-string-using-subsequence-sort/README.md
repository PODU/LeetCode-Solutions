# 3998. Transform Binary String Using Subsequence Sort

**Difficulty:** Medium
**Topics:** String, Greedy, Prefix Sum
**Link:** https://leetcode.com/problems/transform-binary-string-using-subsequence-sort/

## Problem

Subsequence sort only moves 0s left / 1s right and adjacent 10->01 is valid, so t reachable iff ones equal and prefix1(t) <= prefix1(s) everywhere. For '?', assign 1 to the rightmost D = ones(s)-fixedOnes '?'s (minimal-prefix assignment) and check. O(n) per str.

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
