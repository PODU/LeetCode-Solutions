# 4012. Count of Unfinished Tasks After Each Shift

**Difficulty:** Medium
**Topics:** Array, Binary Search, Prefix Sum, Simulation
**Link:** https://leetcode.com/problems/count-of-unfinished-tasks-after-each-shift/

## Problem

Cumulative work W since last restart; W >= total -> 0 and reset, else unfinished = n - (#task prefix sums <= W) by binary search. O((n+q) log n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
