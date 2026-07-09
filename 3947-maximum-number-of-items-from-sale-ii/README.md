# 3947. Maximum Number of Items From Sale II

**Difficulty:** Medium
**Topics:** Array, Greedy, Sorting, Heap (Priority Queue)
**Link:** https://leetcode.com/problems/maximum-number-of-items-from-sale-ii/

## Problem

Copy of item i is worth 2 for the first D_i copies (D_i = # of other items with factor divisible by factor_i), 1 afterwards. Leftover money buys value-1 copies at the global min price cmin. A 2-valued copy at price p is worth taking iff p < 2*cmin (marginal 2 - ceil-loss >= 0), cheapest first. O(n log n) after harmonic divisor counts.

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
