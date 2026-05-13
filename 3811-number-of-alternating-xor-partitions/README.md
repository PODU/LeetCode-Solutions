# 3811. Number of Alternating XOR Partitions

**Difficulty:** Medium
**Topics:** Array, Hash Table, Dynamic Programming, Bit Manipulation
**Link:** https://leetcode.com/problems/number-of-alternating-xor-partitions/

## Problem

Boundary prefix-xor after j blocks is c[j mod 4] with c = [0, t1, t1^t2, t2] (period 4). Sweep prefixes keeping W[r] = ways with j = r mod 4; a new boundary at i extends r -> r+1 when P[i] == c[r+1]. O(n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
