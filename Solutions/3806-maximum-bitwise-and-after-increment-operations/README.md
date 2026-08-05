# 3806. Maximum Bitwise AND After Increment Operations

**Difficulty:** Hard
**Topics:** Array, Greedy, Bit Manipulation, Sorting
**Link:** https://leetcode.com/problems/maximum-bitwise-and-after-increment-operations/

## Problem

Greedy from the top bit: try adding each bit to target T; feasible iff the m cheapest per-element costs sum <= k, where cost(x) = minimal y >= x with T subset of y, minus x (enumerate the raised-bit position). O(31^2 n + 31 n log n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
