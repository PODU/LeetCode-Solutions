# 3854. Minimum Operations to Make Array Parity Alternating

**Difficulty:** Medium
**Topics:** Array, Greedy
**Link:** https://leetcode.com/problems/minimum-operations-to-make-array-parity-alternating/

## Problem

Two parity patterns; cost = #wrong-parity elements. For each optimal pattern the flipped elements independently become v-1 or v+1: sort them and try every "small ones go +1 / large ones go -1" split, tracking range with prefix/suffix min-max plus the fixed elements. O(n log n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
