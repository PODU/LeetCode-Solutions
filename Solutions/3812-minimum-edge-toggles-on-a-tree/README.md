# 3812. Minimum Edge Toggles on a Tree

**Difficulty:** Hard
**Topics:** Tree, Depth-First Search, Graph Theory, Topological Sort, Sorting
**Link:** https://leetcode.com/problems/minimum-edge-toggles-on-a-tree/

## Problem

A toggle set's odd-degree vertices must equal D = {i : start[i] != target[i]}; in a tree the edge subset with a given boundary is unique (empty cycle space), so include the edge above v iff v's subtree holds an odd number of D-vertices. Impossible iff |D| is odd. O(n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
