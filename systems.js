// List of the systems shown on the page.
// One entry per system. The numbers T1, T2, ... are fixed forever:
// never renumber, never reuse a number. Add new systems at the end.
//
// Fields:
//   id         "T24"
//   origin     the case of the paper it comes from (plain text or HTML)
//   equations  number of equations
//   unknowns   number of unknowns
//   solutions  the solution(s) (plain text or HTML), or "" to show "see the paper"
//   file       path of the Magma file, "systems/T24.m"

const DATA_DOI = "";   // e.g. "10.5281/zenodo.1234567", filled in at submission

const SYSTEMS = [
  { id: "S6", origin: "semigroup ⟨3,5⟩, NE = {6}", equations: 15, unknowns: 4, solutions: "", file: "systems/S6.txt" },
];
