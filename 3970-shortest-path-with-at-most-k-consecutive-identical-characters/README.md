# 3970. Shortest Path With At Most K Consecutive Identical Characters

**Difficulty:** Medium
**Topics:** String, Graph Theory, Heap (Priority Queue), Shortest Path
**Link:** https://leetcode.com/problems/shortest-path-with-at-most-k-consecutive-identical-characters/

## Problem

Dijkstra over states (node, current run length <= k); edge u->v continues the run if labels match (run+1 <= k) else resets to 1. O(E k log(nk)).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
