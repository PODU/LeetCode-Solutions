# 4009. Minimum Possible Maximum Waiting Time

**Difficulty:** Hard
**Topics:** Dynamic Programming, Memoization
**Link:** https://leetcode.com/problems/minimum-possible-maximum-waiting-time/

## Problem

Car i allowed when car i-1 starts, so each dispenser's readiness excess w = max(0, free - allowed) <= 20. Memoized DFS over (i, fuel used on dispenser 0, w0, w1) returning (served, minMaxWait) compared lexicographically. O(n * F * 21^2) states.

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
