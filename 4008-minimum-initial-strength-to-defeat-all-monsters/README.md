# 4008. Minimum Initial Strength to Defeat All Monsters

**Difficulty:** Medium
**Topics:** Array, Binary Search, Prefix Sum
**Link:** https://leetcode.com/problems/minimum-initial-strength-to-defeat-all-monsters/

## Problem

Bonus per index via diff array; feasibility of S is monotone (higher S keeps trajectory pointwise higher), so binary search S in [0, sum] with O(n) simulation. O(n log sum).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
