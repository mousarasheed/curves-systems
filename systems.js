// Lists shown on the page.
//
// 1. SYSTEMS: one entry per system. The names (S6, T24, ...) are fixed forever.
//   id         "S6"
//   origin     the case of the paper, e.g. "semigroup ⟨4, 6, 13⟩, NE = {1, 3}, case 2"
//   equations  number of equations
//   unknowns   number of unknowns
//   solutions  the solution(s), or "" to show "see the paper"
//   file       "systems/S6.txt"
//
// 2. OTHER_FILES: candidate polynomials and bases, one entry per file.
//   name         "h1"
//   description  e.g. "candidate polynomial for semigroup ⟨…⟩" or "basis for system S6"
//   file         "candidates/h1.txt" or "bases/B1.txt"

const DATA_DOI = "";   // e.g. "10.5281/zenodo.1234567", filled in at submission

const SYSTEMS = [
    { id: "S6", origin: "semigroup ⟨3,5⟩, NE = {6}", equations: 15, unknowns: 3, solutions: "", file: "systems/S6.txt" },
    { id: "S7", origin: "semigroup ⟨3,5⟩, NE = {3,6}, Case 1", equations: 9, unknowns: 3, solutions: "", file: "systems/S7.txt" },
    { id: "S8", origin: "semigroup ⟨3,5⟩, NE = {3,6}, Case 2", equations: 18, unknowns: 3, solutions: "", solutionsFile: "decompositions/S8-decomposition.txt", file: "systems/S8.txt" },
    { id: "S9", origin: "semigroup ⟨3,5⟩, NE = {1,6}, Case 1", equations: 9, unknowns: 3, solutions: "", file: "systems/S9.txt" },
    { id: "S10", origin: "semigroup ⟨3,5⟩, NE = {1,6}, Case 2", equations: 17, unknowns: 3, solutions: "", solutionsFile: "decompositions/S10-decomposition.txt", file: "systems/S10.txt" },
    { id: "S11", origin: "semigroup ⟨3,5⟩, NE = {1,6}, Case 3", equations: 18, unknowns: 3, solutions: "", file: "systems/S11.txt" },
    { id: "S12", origin: "semigroup ⟨3,5⟩, NE = {1,3,6}, Case 1", equations: 10, unknowns: 3, solutions: "", file: "systems/S12.txt" },
    { id: "S13", origin: "semigroup ⟨3,5⟩, NE = {1,3,6}, Case 2", equations: 8, unknowns: 3, solutions: "", file: "systems/S13.txt" },
    { id: "S14", origin: "semigroup ⟨3,5⟩, NE = {1,3,6}, Case 3", equations: 16, unknowns: 3, solutions: "", solutionsFile: "decompositions/S14-decomposition.txt", file: "systems/S14.txt" },
    { id: "S15", origin: "semigroup ⟨3,5⟩, NE = {1,3,6}, Case 4", equations: 15, unknowns: 3, solutions: "", solutionsFile: "decompositions/S15-decomposition.txt", file: "systems/S15.txt" },


    { id: "S16", origin: "semigroup ⟨3,5⟩, NE = {1,3,6}, Case 5", equations: 12, unknowns: 3, solutions: "", solutionsFile: "decompositions/S16-decomposition.txt", file: "systems/S16.txt" },
    { id: "S17", origin: "semigroup ⟨3,5⟩, NE = {0,3,6}, Case 1", equations: 7, unknowns: 3, solutions: "", file: "systems/S17.txt" },
    { id: "S18", origin: "semigroup ⟨3,5⟩, NE = {0,3,6}, Case 2", equations: 10, unknowns: 3, solutions: "", file: "systems/S18.txt" },
    { id: "S19", origin: "semigroup ⟨3,5⟩, NE = {0,3,6}, Case 3", equations: 11, unknowns: 3, solutions: "", file: "systems/S19.txt" },
    { id: "S20", origin: "semigroup ⟨3,5⟩, NE = {0,3,6}, Case 4", equations: 13, unknowns: 3, solutions: "", file: "systems/S20.txt" },


    { id: "S21", origin: "semigroup ⟨3,5⟩, NE = {0,3,6}, Case 5", equations: 15, unknowns: 3, solutions: "", solutionsFile: "decompositions/S21-decomposition.txt", file: "systems/S21.txt" },


    { id: "T1", origin: "semigroup ⟨4,5⟩, NE = {5,6,10}, Case 1", equations: 30, unknowns: 2, solutions: "", file: "systems/T1.txt" },
    { id: "T2", origin: "semigroup ⟨4,5⟩, NE = {5,6,10}, Case 2", equations: 28, unknowns: 2, solutions: "", file: "systems/T2.txt" },
    { id: "T3", origin: "semigroup ⟨4,5⟩, NE = {5,6,10}, Case 3", equations: 30, unknowns: 3, solutions: "", solutionsFile: "decompositions/T3-decomposition.txt", file: "systems/T3.txt" },
    { id: "T4", origin: "semigroup ⟨4,5⟩, NE = {2,5,6,10}, Case 1", equations: 28, unknowns: 2, solutions: "", file: "systems/T4.txt" },
    { id: "T5", origin: "semigroup ⟨4,5⟩, NE = {2,5,6,10}, Case 2", equations: 33, unknowns: 3, solutions: "", solutionsFile: "decompositions/T5-decomposition.txt", file: "systems/T5.txt" },
    { id: "T6", origin: "semigroup ⟨4,5⟩, NE = {2,5,6,10}, Case 3", equations: 34, unknowns: 3, solutions: "", file: "systems/T6.txt" },
    { id: "T7", origin: "semigroup ⟨4,5⟩, NE = {2,5,6,10}, Case 4", equations: 33, unknowns: 3, solutions: "", solutionsFile: "decompositions/T7-decomposition.txt", file: "systems/T7.txt" },
    { id: "T8", origin: "semigroup ⟨4,5⟩, NE = {2,5,6,10}, Case 5", equations: 32, unknowns: 3, solutions: "", solutionsFile: "decompositions/T8-decomposition.txt", file: "systems/T8.txt" },
    { id: "T9", origin: "semigroup ⟨4,5⟩, NE = {1,5,6,10}, Case 1", equations: 20, unknowns: 3, solutions: "", file: "systems/T9.txt" },
    { id: "T10", origin: "semigroup ⟨4,5⟩, NE = {1,5,6,10}, Case 2", equations: 31, unknowns: 3, solutions: "", file: "systems/T10.txt" },
     { id: "T11", origin: "semigroup ⟨4,5⟩, NE = {0,2,5,6,10}, Case 1", equations: 23, unknowns: 3, solutions: "", file: "systems/T11.txt" },
    { id: "T12", origin: "semigroup ⟨4,5⟩, NE = {0,2,5,6,10}, Case 2", equations: 26, unknowns: 3, solutions: "", solutionsFile: "decompositions/T12-decomposition.txt", file: "systems/T12.txt" },
    { id: "T13", origin: "semigroup ⟨4,5⟩, NE = {0,2,5,6,10}, Case 3", equations: 25, unknowns: 3, solutions: "", file: "systems/T13.txt" },
    { id: "T14", origin: "semigroup ⟨4,5⟩, NE = {0,2,5,6,10}, Case 4", equations: 25, unknowns: 3, solutions: "", solutionsFile: "decompositions/T14-decomposition.txt", file: "systems/T14.txt" },
    { id: "T15", origin: "semigroup ⟨4,5⟩, NE = {0,2,5,6,10}, Case 5", equations: 23, unknowns: 3, solutions: "", solutionsFile: "decompositions/T15-decomposition.txt", file: "systems/T15.txt" },
    { id: "T16", origin: "semigroup ⟨4,5⟩, NE = {1,2,5,6,10}, Case 1", equations: 16, unknowns: 2, solutions: "", file: "systems/T16.txt" },
    { id: "T17", origin: "semigroup ⟨4,5⟩, NE = {1,2,5,6,10}, Case 2", equations: 17, unknowns: 2, solutions: "", file: "systems/T17.txt" },
    { id: "T18", origin: "semigroup ⟨4,5⟩, NE = {1,2,5,6,10}, Case 3", equations: 24, unknowns: 2, solutions: "", solutionsFile: "decompositions/T18-decomposition.txt", file: "systems/T18.txt" },
    { id: "T19", origin: "semigroup ⟨4,5⟩, NE = {1,2,5,6,10}, Case 4", equations: 21, unknowns: 2, solutions: "", solutionsFile: "decompositions/T19-decomposition.txt", file: "systems/T19.txt" },
    { id: "T20", origin: "semigroup ⟨4,5⟩, NE = {1,2,5,6,10}, Case 5", equations: 18, unknowns: 2, solutions: "", solutionsFile: "decompositions/T20-decomposition.txt", file: "systems/T20.txt" },
    { id: "T21", origin: "semigroup ⟨4,5⟩, NE = {1,2,5,6,10}, Case 6", equations: 17, unknowns: 3, solutions: "", solutionsFile: "decompositions/T21-decomposition.txt", file: "systems/T21.txt" },
    { id: "T22", origin: "semigroup ⟨4,5⟩, NE = {1,2,5,6,10}, Case 7", equations: 17, unknowns: 3, solutions: "", solutionsFile: "decompositions/T22-decomposition.txt", file: "systems/T22.txt" },
    { id: "T23", origin: "semigroup ⟨4,5⟩, NE = {1,2,5,6,10}, Case 8", equations: 24, unknowns: 3, solutions: "", solutionsFile: "decompositions/T23-decomposition.txt", file: "systems/T23.txt" },
    { id: "T24", origin: "semigroup ⟨4,5⟩, NE = {1,2,5,6,10}, Case 9", equations: 24, unknowns: 3, solutions: "", file: "systems/T24.txt" },
    { id: "T25", origin: "semigroup ⟨4,5⟩, NE = {1,2,5,6,10}, Case 10", equations: 22, unknowns: 3, solutions: "", solutionsFile: "decompositions/T25-decomposition.txt", file: "systems/T25.txt" },


    
  // { id: "S6", origin: "semigroup ⟨…⟩, NE = {…}", equations: 15, unknowns: 4, solutions: "", file: "systems/S6.txt" },
];

const CANDIDATES = [
  { name: "r1", description: "semigroup ⟨3,5⟩, NE = {1,3,6}, Case 3", file: "candidates/r1.txt" },
  { name: "r2", description: "semigroup ⟨3,5⟩, NE = {1,3,6}, Case 3", file: "candidates/r2.txt" },
  { name: "r3", description: "semigroup ⟨3,5⟩, NE = {1,3,6}, Case 4", file: "candidates/r3.txt" },
  { name: "r4", description: "semigroup ⟨3,5⟩, NE = {0,3,6}, Case 3", file: "candidates/r4.txt" },
  { name: "r5", description: "semigroup ⟨3,5⟩, NE = {0,3,6}, Case 4", file: "candidates/r5.txt" },
  { name: "r6", description: "semigroup ⟨3,5⟩, NE = {0,3,6}, Case 4", file: "candidates/r6.txt" },
    
  { name: "p1", description: "semigroup ⟨3,5⟩, NE = {1,3,6}, Case 5", file: "candidates/p1.txt" },
  { name: "p2", description: "semigroup ⟨3,5⟩, NE = {1,3,6}, Case 5", file: "candidates/p2.txt" },
  { name: "q1", description: "semigroup ⟨4,5⟩, NE = {1,2,5,6,10}, Case 5", file: "candidates/q1.txt" },
];


const BASES = [
    { name: "S-polynomials", description: "Polynomial curves  of degree 4", file: "bases/S-polynomials-.txt" }
    { name: "w2", description: "semigroup ⟨3,5⟩, NE = {1,6}, Case 2", file: "bases/w2,1.txt" },
  { name: "w2", description: "semigroup ⟨3,5⟩, NE = {1,6}, Case 2", file: "bases/w2,2.txt" },
    { name: "w4", description: "semigroup ⟨3,5⟩, NE = {1,6}, Case 3", file: "bases/w4,3.txt" },
    { name: "w4", description: "semigroup ⟨3,5⟩, NE = {1,3,6}, Case 2", file: "bases/w4,4.txt" },
    { name: "w5", description: "semigroup ⟨3,5⟩, NE = {1,3,6}, Case 3", file: "bases/w5,5.txt" },
    { name: "w4", description: "semigroup ⟨3,5⟩, NE = {1,3,6}, Case 3", file: "bases/w4,6.txt" },
    { name: "w4", description: "semigroup ⟨3,5⟩, NE = {1,3,6}, Case 4", file: "bases/w4,7.txt" },
    { name: "w2", description: "semigroup ⟨3,5⟩, NE = {1,3,6}, Case 4", file: "bases/w2,8.txt" },
    { name: "w2", description: "semigroup ⟨3,5⟩, NE = {1,3,6}, Case 5", file: "bases/w2,9.txt" },
    { name: "w4", description: "semigroup ⟨3,5⟩, NE = {1,3,6}, Case 5", file: "bases/w4,10.txt" },
    { name: "w2", description: "semigroup ⟨3,5⟩, NE = {0,3,6}, Case 2", file: "bases/w2,11.txt" },
    { name: "w2", description: "semigroup ⟨3,5⟩, NE = {0,3,6}, Case 3", file: "bases/w2,12.txt" },
    { name: "w5", description: "semigroup ⟨3,5⟩, NE = {0,3,6}, Case 4", file: "bases/w5,13.txt" },
    { name: "w2", description: "semigroup ⟨3,5⟩, NE = {0,3,6}, Case 5", file: "bases/w2,14.txt" },
    { name: "w5", description: "semigroup ⟨3,5⟩, NE = {0,3,6}, Case 5", file: "bases/w5,15.txt" },
];
