// ======================================================================
// System Tn
//
// Data for: A. Assi, M. Rasheed and A. Steel,
//           Classification of plane curves of small degrees.
// Page:     https://mousarasheed.github.io/curves-systems/
//
// Origin:    [case of the paper, e.g. degrees (n,m), semigroup, Section x.y]
// Field:     Q (the rational numbers)
// Unknowns:  k   [a1, ..., ak]
// Equations: N
//
// Load in Magma:
//     load "Tn.m";
// This defines the polynomial ring R, the sequence eqs of the N equations
// and the sequence sols of the solutions given in the paper.
//
// Solve:
//     I := ideal<R | eqs>;
//     Dimension(I);            // 0 if the system has finitely many solutions
//     VarietySequence(I);      // solutions over Q
// ======================================================================

K := Rationals();
R<a1, a2, a3> := PolynomialRing(K, 3);

eqs := [
    a1^2 - a2,
    a2 - 1,
    a3
];

// Solutions stated in the paper, as points (a1, a2, a3).
sols := [
    [K | 1, 1, 0],
    [K | -1, 1, 0]
];

// Check that every listed solution satisfies every equation.
assert forall{ s : s in sols | forall{ f : f in eqs | Evaluate(f, s) eq 0 } };
print "System Tn:", #eqs, "equations,", Rank(R), "unknowns,", #sols, "solution(s) checked.";
