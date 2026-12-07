# Systems for the classification of plane curves of small degrees

This repository contains the polynomial systems used in the paper

> A. Assi, M. Rasheed and A. Steel, *Classification of plane curves of small degrees*.

Some cases of the classification lead to large polynomial systems. The paper gives
only the number of each system and its solutions. The full systems are here, one file
per system, in a format that Magma reads directly.

**Web page:** https://mousarasheed.github.io/curves-systems/
**Archived version (Zenodo):** DOI to be added at submission.

## Numbering

Each system has a number T1, T2, T3, … and this number is the one used in the paper
(for example "System T24"). The file of system T*n* is `systems/Tn.m`.

The numbering is fixed. A number is never changed or reused. New systems, if any,
receive the next free number.

## File format

Each file is a Magma script with three parts.

1. **Header** (Magma comments `//`): the system number, the case of the paper it comes
   from, the field, the unknowns and the number of equations.
2. **The system**: the polynomial ring `R` and the sequence `eqs` of equations.
3. **The solutions** stated in the paper, in the sequence `sols`, followed by a check
   that each of them satisfies every equation.

A template is in `templates/TEMPLATE.m`.

## Loading a system in Magma

Start Magma in the folder `systems` and type

```
load "T24.m";
```

This defines `R`, `eqs` and `sols` and checks the listed solutions. To solve the
system yourself:

```
I := ideal<R | eqs>;
Dimension(I);          // 0 if there are finitely many solutions
VarietySequence(I);    // the solutions over the field of definition
```

## How to cite

Please cite the paper and the dataset:

```bibtex
@misc{ARS-systems,
  author       = {Assi, Abdallah and Rasheed, Mousa and Steel, Allan},
  title        = {Systems for the classification of plane curves of small degrees},
  year         = {2027},
  howpublished = {\url{https://mousarasheed.github.io/curves-systems/}},
  note         = {Archived on Zenodo, doi:10.5281/zenodo.XXXXXXX}
}
```

## License

CC BY 4.0, see `LICENSE.md`.
