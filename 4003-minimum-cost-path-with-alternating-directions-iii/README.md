# 4003. Minimum Cost Path with Alternating Directions III

**Difficulty:** Hard
**Topics:** Graph Theory, Shortest Path, Heap (Priority Queue)
**Link:** https://leetcode.com/problems/minimum-cost-path-with-alternating-directions-iii/

## Problem

Dijkstra over (cell, parity of next action): odd actions conform right/down, even left/up; violating moves and waits add the source cell's penalty on top of destination entry cost (i+1)(j+1). O(mn log mn).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
