# 3977. Minimum Time to Reach Target With Limited Power

**Difficulty:** Hard
**Topics:** Array, Dynamic Programming, Graph Theory, Heap (Priority Queue), Shortest Path
**Link:** https://leetcode.com/problems/minimum-time-to-reach-target-with-limited-power/

## Problem

Dijkstra over states (node, remaining power <= 1000); edge u->v allowed if p >= cost[u], landing at (v, p - cost[u]). At target: min time, then max remaining power among that time. O(E * P log(nP)).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
