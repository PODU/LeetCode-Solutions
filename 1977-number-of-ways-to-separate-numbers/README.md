# 1977. Number of Ways to Separate Numbers

**Difficulty:** Hard
**Topics:** String, Dynamic Programming, Suffix Array, Prefix Sum
**Link:** https://leetcode.com/problems/number-of-ways-to-separate-numbers/

## Problem

DP dp[i][j] on last block num[j..i-1]; range-sum shorter prev blocks via prefix sums, tie-length compared O(1) with an LCP table.

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
