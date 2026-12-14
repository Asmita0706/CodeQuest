
import mongoose from "mongoose";
import dotenv from "dotenv";
import Problem from "./src/models/Problem.js";

dotenv.config();

const problems = [
  // EASY — 10 questions
  {
    title: "Reverse String",
    description: "Write a function that reverses a given string. Example: input 'hello', output 'olleh'.",
    difficulty: "Easy",
    topic: "Strings"
  },
  {
    title: "Two Sum",
    description: "Given an array of integers and a target, return the indices of two numbers that add up to the target.",
    difficulty: "Easy",
    topic: "Arrays"
  },
  {
    title: "Palindrome Number",
    description: "Determine whether an integer reads the same forward and backward.",
    difficulty: "Easy",
    topic: "Math"
  },
  {
    title: "Valid Anagram",
    description: "Given two strings, determine whether one is an anagram of the other.",
    difficulty: "Easy",
    topic: "Strings"
  },
  {
    title: "Binary Search",
    description: "Given a sorted array and a target, return its index or -1 if it is absent.",
    difficulty: "Easy",
    topic: "Searching"
  },
  {
    title: "Find Maximum",
    description: "Find and return the largest element in a non-empty integer array.",
    difficulty: "Easy",
    topic: "Arrays"
  },
  {
    title: "Count Vowels",
    description: "Count the vowels (a, e, i, o, u) in a given string, ignoring letter case.",
    difficulty: "Easy",
    topic: "Strings"
  },
  {
    title: "Fizz Buzz",
    description: "For numbers from 1 to n, output Fizz for multiples of 3, Buzz for multiples of 5, and FizzBuzz for both.",
    difficulty: "Easy",
    topic: "Math"
  },
  {
    title: "Remove Duplicates",
    description: "Return an array containing each distinct element from the input array once.",
    difficulty: "Easy",
    topic: "Arrays"
  },
  {
    title: "Missing Number",
    description: "An array contains distinct numbers from 0 to n with one number missing. Find the missing number.",
    difficulty: "Easy",
    topic: "Arrays"
  },

  // MEDIUM — 10 questions
  {
    title: "Maximum Subarray",
    description: "Find the contiguous subarray with the largest possible sum.",
    difficulty: "Medium",
    topic: "Arrays"
  },
  {
    title: "Group Anagrams",
    description: "Group strings that are anagrams of one another into separate lists.",
    difficulty: "Medium",
    topic: "Hash Maps"
  },
  {
    title: "Longest Substring Without Repeating",
    description: "Find the length of the longest substring containing no repeated characters.",
    difficulty: "Medium",
    topic: "Strings"
  },
  {
    title: "Product Except Self",
    description: "Return an array where each element is the product of all input elements except the one at that index, without using division.",
    difficulty: "Medium",
    topic: "Arrays"
  },
  {
    title: "Three Sum",
    description: "Find all unique triplets in an integer array whose sum is zero.",
    difficulty: "Medium",
    topic: "Arrays"
  },
  {
    title: "Rotate Array",
    description: "Rotate an array to the right by k positions.",
    difficulty: "Medium",
    topic: "Arrays"
  },
  {
    title: "Merge Intervals",
    description: "Merge all overlapping intervals and return the resulting non-overlapping intervals.",
    difficulty: "Medium",
    topic: "Sorting"
  },
  {
    title: "Linked List Cycle",
    description: "Determine whether a singly linked list contains a cycle.",
    difficulty: "Medium",
    topic: "Linked Lists"
  },
  {
    title: "Valid Parentheses",
    description: "Determine whether brackets in a string are correctly matched and nested.",
    difficulty: "Medium",
    topic: "Stacks"
  },
  {
    title: "Top K Frequent Elements",
    description: "Return the k elements that occur most frequently in an integer array.",
    difficulty: "Medium",
    topic: "Hash Maps"
  },

  // HARD — 10 questions
  {
    title: "Median of Two Sorted Arrays",
    description: "Find the median of two sorted arrays in O(log(m+n)) time.",
    difficulty: "Hard",
    topic: "Binary Search"
  },
  {
    title: "Trapping Rain Water",
    description: "Given bar heights representing an elevation map, calculate how much rainwater can be trapped.",
    difficulty: "Hard",
    topic: "Arrays"
  },
  {
    title: "Merge K Sorted Lists",
    description: "Merge k sorted linked lists into one sorted linked list.",
    difficulty: "Hard",
    topic: "Linked Lists"
  },
  {
    title: "Longest Valid Parentheses",
    description: "Find the length of the longest substring containing valid, balanced parentheses.",
    difficulty: "Hard",
    topic: "Dynamic Programming"
  },
  {
    title: "Word Ladder",
    description: "Find the shortest transformation sequence between two words, changing one letter at a time using a supplied word list.",
    difficulty: "Hard",
    topic: "Graphs"
  },
  {
    title: "N Queens",
    description: "Place n queens on an n by n chessboard so that no two queens attack each other, and return all valid arrangements.",
    difficulty: "Hard",
    topic: "Backtracking"
  },
  {
    title: "Minimum Window Substring",
    description: "Find the smallest substring of a string that contains every character of another string, including required frequencies.",
    difficulty: "Hard",
    topic: "Strings"
  },
  {
    title: "Serialize and Deserialize Binary Tree",
    description: "Design methods to convert a binary tree into a string and reconstruct the same tree from that string.",
    difficulty: "Hard",
    topic: "Trees"
  },
  {
    title: "Largest Rectangle in Histogram",
    description: "Given histogram bar heights, find the largest rectangular area that can be formed.",
    difficulty: "Hard",
    topic: "Stacks"
  },
  {
    title: "Word Search II",
    description: "Given a character grid and a list of words, return all words that can be formed by adjacent grid cells without reusing a cell.",
    difficulty: "Hard",
    topic: "Tries"
  },

  // ADDITIONAL EASY — 10 QUESTIONS
  {
    title: "Second Largest Element",
    description: "Find the second largest distinct element in an integer array.",
    difficulty: "Easy",
    topic: "Arrays"
  },
  {
    title: "Move Zeroes",
    description: "Move all zeroes in an array to the end while maintaining the order of non-zero elements.",
    difficulty: "Easy",
    topic: "Arrays"
  },
  {
    title: "First Non-Repeating Character",
    description: "Find the first character in a string that appears only once.",
    difficulty: "Easy",
    topic: "Strings"
  },
  {
    title: "Check Sorted Array",
    description: "Determine whether an integer array is sorted in non-decreasing order.",
    difficulty: "Easy",
    topic: "Arrays"
  },
  {
    title: "Factorial",
    description: "Calculate the factorial of a given non-negative integer.",
    difficulty: "Easy",
    topic: "Math"
  },
  {
    title: "Sum of Array",
    description: "Calculate the sum of all elements in an integer array.",
    difficulty: "Easy",
    topic: "Arrays"
  },
  {
    title: "Reverse Words",
    description: "Reverse the order of words in a given sentence.",
    difficulty: "Easy",
    topic: "Strings"
  },
  {
    title: "Count Set Bits",
    description: "Count the number of set bits (1s) in the binary representation of an integer.",
    difficulty: "Easy",
    topic: "Bit Manipulation"
  },
  {
    title: "Greatest Common Divisor",
    description: "Find the greatest common divisor of two positive integers.",
    difficulty: "Easy",
    topic: "Math"
  },
  {
    title: "Merge Two Sorted Arrays",
    description: "Merge two sorted integer arrays into one sorted array.",
    difficulty: "Easy",
    topic: "Arrays"
  },

  // ADDITIONAL MEDIUM — 10 QUESTIONS
  {
    title: "Subarray Sum Equals K",
    description: "Count the number of continuous subarrays whose sum equals a given target k.",
    difficulty: "Medium",
    topic: "Arrays"
  },
  {
    title: "Sort Colors",
    description: "Sort an array containing only 0, 1 and 2 in-place.",
    difficulty: "Medium",
    topic: "Sorting"
  },
  {
    title: "Set Matrix Zeroes",
    description: "If an element in a matrix is zero, set its entire row and column to zero.",
    difficulty: "Medium",
    topic: "Matrices"
  },
  {
    title: "Spiral Matrix",
    description: "Return all elements of a matrix in spiral order.",
    difficulty: "Medium",
    topic: "Matrices"
  },
  {
    title: "Daily Temperatures",
    description: "For each day, find how many days must pass until a warmer temperature occurs.",
    difficulty: "Medium",
    topic: "Stacks"
  },
  {
    title: "Kth Largest Element",
    description: "Find the kth largest element in an unsorted array.",
    difficulty: "Medium",
    topic: "Heaps"
  },
  {
    title: "Coin Change",
    description: "Find the minimum number of coins needed to make a given amount.",
    difficulty: "Medium",
    topic: "Dynamic Programming"
  },
  {
    title: "Number of Islands",
    description: "Count the number of islands in a grid of land and water cells.",
    difficulty: "Medium",
    topic: "Graphs"
  },
  {
    title: "Reorder List",
    description: "Reorder a linked list by alternating nodes from the beginning and end.",
    difficulty: "Medium",
    topic: "Linked Lists"
  },
  {
    title: "Longest Increasing Subsequence",
    description: "Find the length of the longest strictly increasing subsequence in an array.",
    difficulty: "Medium",
    topic: "Dynamic Programming"
  },

  // ADDITIONAL HARD — 10 QUESTIONS
  {
    title: "Regular Expression Matching",
    description: "Implement pattern matching with support for '.' and '*' characters.",
    difficulty: "Hard",
    topic: "Dynamic Programming"
  },
  {
    title: "Edit Distance",
    description: "Find the minimum number of operations required to convert one string into another.",
    difficulty: "Hard",
    topic: "Dynamic Programming"
  },
  {
    title: "Sliding Window Maximum",
    description: "Find the maximum element in every sliding window of size k.",
    difficulty: "Hard",
    topic: "Arrays"
  },
  {
    title: "Alien Dictionary",
    description: "Determine the character order of an alien language from a sorted dictionary.",
    difficulty: "Hard",
    topic: "Graphs"
  },
  {
    title: "Burst Balloons",
    description: "Find the maximum coins obtainable by bursting balloons in an optimal order.",
    difficulty: "Hard",
    topic: "Dynamic Programming"
  },
  {
    title: "Palindrome Partitioning II",
    description: "Find the minimum cuts needed to partition a string into palindromic substrings.",
    difficulty: "Hard",
    topic: "Dynamic Programming"
  },
  {
    title: "Critical Connections",
    description: "Find all bridges in an undirected connected graph.",
    difficulty: "Hard",
    topic: "Graphs"
  },
  {
    title: "Wildcard Matching",
    description: "Implement string matching with support for '?' and '*' wildcard characters.",
    difficulty: "Hard",
    topic: "Dynamic Programming"
  },
  {
    title: "Maximum Profit in Job Scheduling",
    description: "Find the maximum profit from non-overlapping jobs with given start times, end times and profits.",
    difficulty: "Hard",
    topic: "Dynamic Programming"
  },
  {
    title: "Count of Smaller Numbers After Self",
    description: "For each element in an array, count the smaller elements that appear after it.",
    difficulty: "Hard",
    topic: "Binary Indexed Tree"
  }

];

async function seedProblems() {
  try {
    const mode = process.env.DATABASE_MODE || "local";

const mongoUri =
  mode === "atlas"
    ? process.env.MONGODB_URI_ATLAS
    : process.env.MONGODB_URI_LOCAL;

if (!mongoUri) {
  throw new Error(`MongoDB URI missing for ${mode} environment`);
}

await mongoose.connect(mongoUri);
    console.log("Connected to MongoDB.");

    const existingTitles = await Problem.find(
      {},
      { title: 1, _id: 0 }
    );

    const existingTitleSet = new Set(
      existingTitles.map((problem) => problem.title.toLowerCase())
    );

    const newProblems = problems.filter(
      (problem) => !existingTitleSet.has(problem.title.toLowerCase())
    );

    if (newProblems.length > 0) {
      const inserted = await Problem.insertMany(newProblems);
      console.log(`Added ${inserted.length} new problems.`);
    } else {
      console.log("No new problems needed.");
    }

    const allProblems = await Problem.find({}, { title: 1, difficulty: 1, _id: 0 });

    const counts = {
      Easy: allProblems.filter((p) => p.difficulty === "Easy").length,
      Medium: allProblems.filter((p) => p.difficulty === "Medium").length,
      Hard: allProblems.filter((p) => p.difficulty === "Hard").length
    };

    console.log("Total problems in database:", allProblems.length);
    console.log("Difficulty counts:", counts);
    console.log("Existing problems were preserved.");
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB connection closed.");
  }
}

seedProblems();
