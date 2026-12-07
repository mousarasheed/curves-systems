# Systems for the classification of plane curves of small degrees

This repository contains the polynomial systems used in the paper

> A. Assi, M. Rasheed and A. Steel, *Classification of plane curves of small degrees*.

Some cases of the classification lead to large polynomial systems. The paper gives
only the name of each system and its solutions. The full systems are here, one
text file per system.

**Web page:** https://mousarasheed.github.io/curves-systems/
**Archived version (Zenodo):** DOI to be added at submission.

## Names of the systems

Each system has a name such as S6 or T24, which is the name used in the paper.
The file of a system is `systems/<name>.txt`, for example `systems/S6.txt`.
The names are fixed and never changed or reused.

## File format

Each file is plain text. It contains the tasks of the computation, the equations
`f1, f2, …` (coefficients that must vanish), the inequations `g1, g2, …`
(coefficients that must be nonzero) and the added bases. The equations are
written in Magma syntax and can be copied directly into Magma.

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
