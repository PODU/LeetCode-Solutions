# 3781. Maximum Score After Binary Swaps

**Difficulty:** Medium
**Topics:** Array, String, Greedy, Heap (Priority Queue)
**Link:** https://leetcode.com/problems/maximum-score-after-binary-swaps/

## Problem

Ones only move left and cannot cross, so a chosen set Q (|Q| = m ones) is feasible iff |Q âˆ© suffix starting at t| <= m - onesBefore(t). Sweep right to left with a min-heap, evicting the smallest when the suffix cap is exceeded. O(n log n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
