# 3981. Count Distinct Ways to Form Target from Two Strings

**Difficulty:** Hard
**Topics:** String, Dynamic Programming, Prefix Sum
**Link:** https://leetcode.com/problems/count-distinct-ways-to-form-target-from-two-strings/

## Problem

dp[t][i][j] over target suffix with word pointers; per target char build suffix accumulators so each cell sums matching next indices in O(1). Subtract single-string embedding counts. O(T*W1*W2).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
