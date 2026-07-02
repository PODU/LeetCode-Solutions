# 3928. Minimum Cost to Buy Apples II

**Difficulty:** Hard
**Topics:** Array, Graph Theory, Heap (Priority Queue), Shortest Path
**Link:** https://leetcode.com/problems/minimum-cost-to-buy-apples-ii/

## Problem

Per start i: Dijkstra with cost metric and with cost*tax metric; answer min over j of Dc(i,j) + prices[j] + Dt(i,j). n <= 1000, e <= 2000 so n Dijkstras are fine. O(n * e log n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
