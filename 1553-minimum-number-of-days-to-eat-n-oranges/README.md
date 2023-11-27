# 1553. Minimum Number of Days to Eat N Oranges

**Difficulty:** Hard
**Topics:** Dynamic Programming, Memoization
**Link:** https://leetcode.com/problems/minimum-number-of-days-to-eat-n-oranges/

## Problem

dp(n)=1+min(n%2+dp(n/2), n%3+dp(n/3)), Map memo. O(log^2 n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
