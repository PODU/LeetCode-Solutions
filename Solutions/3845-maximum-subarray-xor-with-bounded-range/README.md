# 3845. Maximum Subarray XOR with Bounded Range

**Difficulty:** Hard
**Topics:** Array, Bit Manipulation, Trie, Queue, Sliding Window, Prefix Sum, Monotonic Queue
**Link:** https://leetcode.com/problems/maximum-subarray-xor-with-bounded-range/

## Problem

Two pointers (max/min deques) give the minimal valid l per r; keep prefix xors P[l] for l in the window in a counting trie and query max P[r+1] xor P[l]. Values < 2^15. O(n * 15).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
