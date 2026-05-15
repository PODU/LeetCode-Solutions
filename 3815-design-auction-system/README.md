# 3815. Design Auction System

**Difficulty:** Medium
**Topics:** Hash Table, Design, Heap (Priority Queue), Ordered Set
**Link:** https://leetcode.com/problems/design-auction-system/

## Problem

Per item: Map userId -> amount plus a lazy max-heap of [amount, userId]; getHighestBidder pops stale entries. O(log n) amortized per op. heap entries [amount, userId]; max by amount then userId

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
