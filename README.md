Merge Three Sorted Arrays
TypeScript implementation of a 3-way merge function that combines three integer arrays into one sorted ascending array — without using any .sort() function.

Problem Statement
Implement the following function:
typescriptmerge(collection_1: number[], collection_2: number[], collection_3: number[]): number[]
ParameterPre-sorted ordercollection_1Ascending (min → max)collection_2Descending (max → min)collection_3Ascending (min → max)
Returns a single array containing all elements sorted ascending.
Constraint: No .sort() function allowed.

Algorithm
Uses a 3-pointer merge (similar to the merge step in Merge Sort):

collection_1 and collection_3 are read left → right (already ascending)
collection_2 is read right → left (reverse pointer turns descending into ascending — no extra memory needed)
At each step, pick the smallest value among the three active pointers and push it to the result

collection_1:  [1, 4, 7]   →  pointer i (left → right)
collection_2:  [9, 6, 3]   →  pointer j (right → left = ascending)
collection_3:  [2, 5, 8]   →  pointer k (left → right)

result: [1, 2, 3, 4, 5, 6, 7, 8, 9] ✓
Time complexity: O(n) — n = total number of elements
Space complexity: O(n) — result array only

Project Structure
Primo/
├── src/
│   └── merge.ts          # Implementation
├── tests/
│   └── merge.test.ts     # Unit tests (13 test cases)
├── jest.config.js
├── tsconfig.json
└── package.json

Setup
bash# Clone the repo
git clone https://github.com/ohm11/typescript-project-with-unit-test.git
cd Primo

# Install dependencies
npm install

Run Tests
bashnpm test
Expected output:
PASS tests/merge.test.ts
  merge(collection_1, collection_2, collection_3)
    ✓ merges three typical arrays into sorted ascending array
    ✓ handles arrays with duplicate values
    ✓ handles arrays of different lengths
    ✓ all three arrays empty
    ✓ only collection_1 has elements
    ✓ only collection_2 has elements (descending)
    ✓ only collection_3 has elements
    ✓ single element arrays
    ✓ all elements are the same value
    ✓ handles negative numbers
    ✓ arrays containing zeros
    ✓ result is non-decreasing order
    ✓ source code does not use .sort()

Tests: 13 passed, 13 total

Build
bashnpm run build
Compiled output will be in the dist/ folder.

Test Cases Covered
CategoryDescriptionBasicTypical arrays, duplicates, different lengthsEdge: emptyAll empty, only one array has elements (3 variants)Edge: singleOne element per arrayEdge: special valuesAll identical, negative numbers, zerosCorrectnessResult is monotonically non-decreasingRule checkSource code contains no .sort() call
