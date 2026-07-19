# 3971. Maximum Total Value

**Difficulty:** Hard
**Topics:** Array, Math, Binary Search, Greedy
**Link:** https://leetcode.com/problems/maximum-total-value/

## Problem

Gains per index form decreasing arithmetic sequences; take the top-m positive gains. Binary search threshold T = smallest value with count(gains >= T) <= m; sum those via arithmetic series (mod p with split mulmod), then fill leftover slots with gains equal to T-1. O(n log V).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
