# 3757. Number of Effective Subsequences

**Difficulty:** Hard
**Topics:** Array, Math, Dynamic Programming, Bit Manipulation, Combinatorics
**Link:** https://leetcode.com/problems/number-of-effective-subsequences/

## Problem

Removing S is effective iff OR(complement) < T (the total OR). Complements biject with subsets, so answer = 2^n - #{subsets R : OR(R) == T}. Every element is a submask of T; compress T's bits (b <= 20) and use inclusion-exclusion: G = sum_U (-1)^(b-|U|) 2^{c(U)}, c(U) = #elements submask of U via SOS DP. O(2^b * b).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
