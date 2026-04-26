# 3771. Total Score of Dungeon Runs

**Difficulty:** Medium
**Topics:** Array, Binary Search, Prefix Sum
**Link:** https://leetcode.com/problems/total-score-of-dungeon-runs/

## Problem

Point at room i from start j iff D[j-1] >= req[i] + D[i] - hp with D the (increasing) damage prefix. Binary search the first adequate prefix per i. O(n log n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
