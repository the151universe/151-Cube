/* GENERATO da tools/fai-casi.js — non si modifica a mano. Ogni algoritmo è provato dal modello (tests/run.mjs). */
(function (root) {
  var CASES = [
 {
  "id": "oll",
  "size": 2,
  "pic": "oll",
  "short": "OLL",
  "showBottom": false,
  "name": "Top face (OLL)",
  "source": "speedsolving.com wiki: https://www.speedsolving.com/wiki/index.php?title=OLL_(2x2x2) and https://www.speedsolving.com/wiki/index.php?title=PBL",
  "cases": [
   {
    "id": "oll-1",
    "n": 1,
    "name": "Antisune",
    "alg": "L' U' L U' L' U2 L",
    "alt": [
     "R U2 R' U' R U' R'"
    ],
    "setup": "R U R' U R U2 R'"
   },
   {
    "id": "oll-2",
    "n": 2,
    "name": "Sune",
    "alg": "R U R' U R U2 R'",
    "alt": [
     "L' U2 L U L' U L"
    ],
    "setup": "L' U' L U' L' U2 L"
   },
   {
    "id": "oll-3",
    "n": 3,
    "name": "T",
    "alg": "R U R' U' R' F R F'",
    "alt": [
     "L' U' L U L F' L' F"
    ],
    "setup": "F R' F' R U R U' R'"
   },
   {
    "id": "oll-4",
    "n": 4,
    "name": "U",
    "alg": "F R U R' U' F'",
    "alt": [
     "F U R U' R' F'"
    ],
    "setup": "F R U R' U' F'"
   },
   {
    "id": "oll-5",
    "n": 5,
    "name": "Pi",
    "alg": "F R U R' U' R U R' U' F'",
    "alt": [
     "R U2 R2 U' R2 U' R2 U2 R"
    ],
    "setup": "R' U2 R2 U R2 U R2 U2 R'"
   },
   {
    "id": "oll-6",
    "n": 6,
    "name": "L",
    "alg": "F R' F' R U R U' R'",
    "alt": [
     "F R U' R' U' R U R' F'"
    ],
    "setup": "R U R' U' R' F R F'"
   },
   {
    "id": "oll-7",
    "n": 7,
    "name": "H",
    "alg": "R2 U2 R U2 R2",
    "alt": [
     "F R U R' U' R U R' U' R U R' U' F'"
    ],
    "setup": "R2 U2 R' U2 R2"
   }
  ]
 },
 {
  "id": "pbl",
  "size": 2,
  "pic": "top",
  "short": "PBL",
  "showBottom": true,
  "name": "Both layers (PBL)",
  "source": "speedsolving.com wiki: https://www.speedsolving.com/wiki/index.php?title=OLL_(2x2x2) and https://www.speedsolving.com/wiki/index.php?title=PBL",
  "cases": [
   {
    "id": "pbl-1",
    "n": 1,
    "name": "Bar / Bar",
    "top": "adj",
    "bottom": "adj",
    "alg": "R2 U' B2 U2 R2 U' R2",
    "alt": [
     "R2 U' R2 U2 F2 U' R2"
    ],
    "setup": "R2 U R2 U2 B2 U R2"
   },
   {
    "id": "pbl-2",
    "n": 2,
    "name": "None / None",
    "top": "diag",
    "bottom": "diag",
    "alg": "R2 F2 R2",
    "alt": [
     "R2 B2 R2"
    ],
    "setup": "R2 F2 R2"
   },
   {
    "id": "pbl-3",
    "n": 3,
    "name": "Bar / None",
    "top": "adj",
    "bottom": "diag",
    "alg": "R U' R F2 R' U R'",
    "alt": [
     "R' F R' F2 R U' R"
    ],
    "setup": "R' U R' F2 R F' R"
   },
   {
    "id": "pbl-4",
    "n": 4,
    "name": "None / Complete",
    "top": "diag",
    "bottom": "solved",
    "alg": "F R U' R' U' R U R' F' R U R' U' R' F R F'",
    "alt": [
     "R U' R' U' F2 U' R U R' U F2"
    ],
    "setup": "F2 U' R U' R' U F2 U R U R'"
   },
   {
    "id": "pbl-5",
    "n": 5,
    "name": "Bar / Complete",
    "top": "adj",
    "bottom": "solved",
    "alg": "R U2 R' U' R U2 L' U R' U' L",
    "alt": [
     "R U R' U' R' F R2 U' R' U' R U R' F'"
    ],
    "setup": "F R U' R' U R U R2 F' R U R U' R'"
   }
  ]
 },
 {
  "id": "cll",
  "size": 2,
  "pic": "top",
  "short": "CLL",
  "showBottom": false,
  "name": "CLL",
  "source": "https://www.speedcubedb.com/a/2x2/CLL (top-voted, taken 2026-12-06)",
  "cases": [
   {
    "id": "cll-Sune-1",
    "name": "Sune 1",
    "group": "Sune",
    "alg": "L' U2 L U2 L F' L' F",
    "alt": [
     "R' U2 R U2 R B' R' B",
     "R' F2 R U2 R U' R' F"
    ],
    "setup": "B' R B R' U2 R' U2 R"
   },
   {
    "id": "cll-Sune-2",
    "name": "Sune 2",
    "group": "Sune",
    "alg": "R U R' U' R' F R F' R U R' U R U2 R'",
    "alt": [
     "R U2 R' F R U2 R' U R U' R' F",
     "R U' R U' R' U R' U' y R U' R'"
    ],
    "setup": "F' R U R' U' R U2 R' F' R U2 R'"
   },
   {
    "id": "cll-Sune-3",
    "name": "Sune 3",
    "group": "Sune",
    "alg": "R U' R' F R' F' R",
    "alt": [
     "R U' R' F L' U' L",
     "L F' L' F L' U' L"
    ],
    "setup": "L' U L F' R U R'"
   },
   {
    "id": "cll-Sune-4",
    "name": "Sune 4",
    "group": "Sune",
    "alg": "F R' F' R U2 R U2 R'",
    "alt": [
     "R U' R' F R' F2 R U R U' R' F"
    ],
    "setup": "F' R U R' U' R' F2 R F' R U R'"
   },
   {
    "id": "cll-Sune-5",
    "name": "Sune 5",
    "group": "Sune",
    "alg": "R U R' U R' F R F' R U2 R'",
    "alt": [
     "U2 R U R' U R' F R F' R U2 R'",
     "R U R' U' R' F R F' R U' R' F R' F' R"
    ],
    "setup": "R U2 R' F R' F' R U' R U' R' U2"
   },
   {
    "id": "cll-Sune-6",
    "name": "Sune 6",
    "group": "Sune",
    "alg": "R U R' U R U2 R'",
    "alt": [
     "R U R2 U' R2 U R",
     "R' U2 R U R' U R"
    ],
    "setup": "R' U' R2 U R2 U' R'"
   },
   {
    "id": "cll-Antisune-1",
    "name": "Antisune 1",
    "group": "Antisune",
    "alg": "R U2 R' U' R U' R'",
    "alt": [
     "R' U' R U' R' U2 R",
     "L' U' L U' L' U2 L"
    ],
    "setup": "R' U2 R U R' U R"
   },
   {
    "id": "cll-Antisune-2",
    "name": "Antisune 2",
    "group": "Antisune",
    "alg": "R U2 R' F R' F' R U' R U' R'",
    "alt": [
     "R' U R U' R2 F R F' R U R' U' R",
     "L' U' L U' L F' L' F L' U2 L"
    ],
    "setup": "R' U R U' R' F R' F' R2 U R' U' R"
   },
   {
    "id": "cll-Antisune-3",
    "name": "Antisune 3",
    "group": "Antisune",
    "alg": "F' L F L' U2 L' U2 L",
    "alt": [
     "R' U L U' R U L'",
     "F' R U R' U2 R' F2 R"
    ],
    "setup": "R' F2 R U2 R U' R' F"
   },
   {
    "id": "cll-Antisune-4",
    "name": "Antisune 4",
    "group": "Antisune",
    "alg": "R' F R F' R U R'",
    "alt": [
     "U2 L' U R U' L U R'",
     "L' U L F' R U R'"
    ],
    "setup": "R U' L' U R' U' L U2"
   },
   {
    "id": "cll-Antisune-5",
    "name": "Antisune 5",
    "group": "Antisune",
    "alg": "R U2 R' U2 R' F R F'",
    "alt": [],
    "setup": "F R' F' R U2 R U2 R'"
   },
   {
    "id": "cll-Antisune-6",
    "name": "Antisune 6",
    "group": "Antisune",
    "alg": "R U2 R' U' R U' R' F R' F' R U R U' R' U'",
    "alt": [
     "R2 F' U' R2 F' R2 U F R2",
     "R2 F R U2 R U' R' U2 F' R"
    ],
    "setup": "R2 F' U' R2 F R2 U F R2"
   },
   {
    "id": "cll-Pi-1",
    "name": "Pi 1",
    "group": "Pi",
    "alg": "F R' F' R U2 R U' R' U R U2 R'",
    "alt": [
     "R' F2 R F' U2 R U' R' U' F",
     "U F U R U' R' U R U' R2 F' R U R U' R'"
    ],
    "setup": "F' U R U R' U2 F R' F2 R"
   },
   {
    "id": "cll-Pi-2",
    "name": "Pi 2",
    "group": "Pi",
    "alg": "R U2 R' U' R U R' U2 R' F R F'",
    "alt": [
     "F' R U R' U2 R' F R U' R' F2 R",
     "R U R' U' R' F R2 U R' U' R U R' U' F'"
    ],
    "setup": "R' F2 R U R' F' R U2 R U' R' F"
   },
   {
    "id": "cll-Pi-3",
    "name": "Pi 3",
    "group": "Pi",
    "alg": "F R2 U' R2 U R2 U R2 F'",
    "alt": [
     "R U' R U' R' U R' F R2 F'",
     "F R' F' R U2 F R' F' R2 U2 R'"
    ],
    "setup": "F R2 F' R U' R U R' U R'"
   },
   {
    "id": "cll-Pi-4",
    "name": "Pi 4",
    "group": "Pi",
    "alg": "R' F R F' R U' R' U' R U' R'",
    "alt": [
     "R U' R' F R' F R U R' F R",
     "R U' R' F L' U L U L' U L"
    ],
    "setup": "R' F' R U' R' F' R F' R U R'"
   },
   {
    "id": "cll-Pi-5",
    "name": "Pi 5",
    "group": "Pi",
    "alg": "R' U' R' F R F' R U' R' U2 R",
    "alt": [
     "R2 U R' U' F R F' R U' R2",
     "U' R' U' R' F R F' R U' R' U2 R"
    ],
    "setup": "R2 U R' F R' F' U R U' R2"
   },
   {
    "id": "cll-Pi-6",
    "name": "Pi 6",
    "group": "Pi",
    "alg": "F R U R' U' R U R' U' F'",
    "alt": [
     "R U' R2 U R2 U R2 U' R",
     "R' U R2 U' R2 U' R2 U R'"
    ],
    "setup": "R' U R2 U' R2 U' R2 U R'"
   },
   {
    "id": "cll-H-1",
    "name": "H 1",
    "group": "H",
    "alg": "F R2 U' R2 U' R2 U R2 F'",
    "alt": [
     "F R U' R' U R U2 R' U' R U R' U' F'",
     "R' U2 R y R' U R' U' R U' R"
    ],
    "setup": "F U R U' R' U R U2 R' U' R U R' F'"
   },
   {
    "id": "cll-H-2",
    "name": "H 2",
    "group": "H",
    "alg": "R U R' U R U R' F R' F' R",
    "alt": [
     "R' F' R U' R' F' R F' R U R'",
     "R U R' U R U L' U R' U' L"
    ],
    "setup": "R U' R' F R' F R U R' F R"
   },
   {
    "id": "cll-H-3",
    "name": "H 3",
    "group": "H",
    "alg": "F R U R' U' R U R' U' R U R' U' F'",
    "alt": [
     "R U' R' F R' F' R2 U' R' F R' F' R"
    ],
    "setup": "R' F R F' R U R2 F R F' R U R'"
   },
   {
    "id": "cll-H-4",
    "name": "H 4",
    "group": "H",
    "alg": "R2 U2 R' U2 R2",
    "alt": [
     "R2 U2 R U2 R2",
     "R U R' U R U' R' U R U2 R'"
    ],
    "setup": "R2 U2 R' U2 R2"
   },
   {
    "id": "cll-U-1",
    "name": "U 1",
    "group": "U",
    "alg": "F R U R' U' F'",
    "alt": [
     "F U R U' R' F'",
     "R' F' U' F U R"
    ],
    "setup": "F R U R' U' F'"
   },
   {
    "id": "cll-U-2",
    "name": "U 2",
    "group": "U",
    "alg": "R' U' R2 U R' U2 R U2 R' U R'",
    "alt": [
     "R2 F2 R U R' F R2 U2 R' U' R",
     "R' F U' R U' R' U2 F2 R"
    ],
    "setup": "R' U R U2 R2 F' R U' R' F2 R2"
   },
   {
    "id": "cll-U-3",
    "name": "U 3",
    "group": "U",
    "alg": "F R U R' U2 F' R U' R' F",
    "alt": [
     "R' F R U' R' U' R U R' F' R U R' U' R' F R F' R",
     "R U2 R U' R' F R' F2 U' F"
    ],
    "setup": "R' F R' F' R U R U' R' F R U' R' U R U R' F' R"
   },
   {
    "id": "cll-U-4",
    "name": "U 4",
    "group": "U",
    "alg": "F R' F' R U' R U' R' U2 R U' R'",
    "alt": [
     "F R U' R' U R U R' U R U' R' F'",
     "F' R U R' U' R' F R2 U R' U R U2 R'"
    ],
    "setup": "F R U R' U' R U' R' U' R U R' F'"
   },
   {
    "id": "cll-U-5",
    "name": "U 5",
    "group": "U",
    "alg": "R U' R2 F R F' R U R' U' R U R'",
    "alt": [
     "R U2 R' U R' F2 R F' R' F2 R",
     "R2 D' R U2 R' D R U2 R"
    ],
    "setup": "R' F2 R F R' F2 R U' R U2 R'"
   },
   {
    "id": "cll-U-6",
    "name": "U 6",
    "group": "U",
    "alg": "R' U R' F R F' R U2 R' U R",
    "alt": [
     "L' U L2 F' L' F L' U' L U L' U' L",
     "R' F R2 U' R' F R' F' R U R' F' R"
    ],
    "setup": "L' U L U' L' U L F' L F L2 U' L"
   },
   {
    "id": "cll-T-1",
    "name": "T 1",
    "group": "T",
    "alg": "R U R' U' R' F R F'",
    "alt": [
     "R' U' R U F R F'",
     "U' x L U R' U' L' U R U' x'"
    ],
    "setup": "F R' F' U' R' U R"
   },
   {
    "id": "cll-T-2",
    "name": "T 2",
    "group": "T",
    "alg": "L' U' L U L F' L' F",
    "alt": [
     "R' F' R U R U' R' F",
     "R U R' U' y L' U' L"
    ],
    "setup": "F' R U R' U' R' F R"
   },
   {
    "id": "cll-T-3",
    "name": "T 3",
    "group": "T",
    "alg": "F U' R U2 R' U' F2 R U R'",
    "alt": [
     "R U2 R2 F R F' R U' R' U R U2 R'",
     "R U F R' F' R U2 R U2 R2"
    ],
    "setup": "R U2 R' U' R U R' F R' F' R2 U2 R'"
   },
   {
    "id": "cll-T-4",
    "name": "T 4",
    "group": "T",
    "alg": "R' U R U2 R2 F' R U' R' F2 R2",
    "alt": [
     "R' U R' F U' R U F2 R2",
     "R' U R' U2 R U2 R' U R2 U' R'"
    ],
    "setup": "R2 F2 U' R' U F' R U' R"
   },
   {
    "id": "cll-T-5",
    "name": "T 5",
    "group": "T",
    "alg": "F R U R' U' R U' R' U' R U R' F'",
    "alt": [
     "R U R' U' R U' R' F' U' F R U R'",
     "R U R' U2 R U R' U R' F R F'"
    ],
    "setup": "R U' R' F' U F R U R' U R U' R'"
   },
   {
    "id": "cll-T-6",
    "name": "T 6",
    "group": "T",
    "alg": "R' U R U2 R2 F R F' R",
    "alt": [
     "R U' R' U2 L2 F' L' U L'"
    ],
    "setup": "L U' L F L2 U2 R U R'"
   },
   {
    "id": "cll-L-1",
    "name": "L 1",
    "group": "L",
    "alg": "R U2 R' F' R U2 R' U R' F2 R",
    "alt": [
     "R' U' R U2 R' F R' F' R U' R",
     "R' F' R U R' U' R' F R2 U' R' U2 R"
    ],
    "setup": "R' U R' F R F' R U2 R' U R"
   },
   {
    "id": "cll-L-2",
    "name": "L 2",
    "group": "L",
    "alg": "R U2 R2 F2 R U R' F2 R F'",
    "alt": [
     "R U' R' U R U' R' F R' F' R2 U R'",
     "R' U2 R' U' F R2 F' U R2"
    ],
    "setup": "R U' R2 F R F' R U R' U' R U R'"
   },
   {
    "id": "cll-L-3",
    "name": "L 3",
    "group": "L",
    "alg": "R' U R' U2 R U' R' U R U' R2",
    "alt": [
     "R2 U' R U2 R' U2 R U' R2",
     "R U R' U R U' R' U R U' R' U R U2 R'"
    ],
    "setup": "R2 U R' U2 R U2 R' U R2"
   },
   {
    "id": "cll-L-4",
    "name": "L 4",
    "group": "L",
    "alg": "R U2 R2 F R F' R U2 R'",
    "alt": [
     "R U2 R' F R' F' R2 U2 R'",
     "R U R' L' U2 R U R' U2 L"
    ],
    "setup": "R U2 R2 F R F' R U2 R'"
   },
   {
    "id": "cll-L-5",
    "name": "L 5",
    "group": "L",
    "alg": "F R' F' R U R U' R'",
    "alt": [
     "F R' F' U' R' U R",
     "F' U R U' R' F2 R U' R'"
    ],
    "setup": "R' U' R U F R F'"
   },
   {
    "id": "cll-L-6",
    "name": "L 6",
    "group": "L",
    "alg": "F' R U R' U' R' F R",
    "alt": [
     "F R U' R' U' R U R' F'",
     "R U R U' R' F R' F'"
    ],
    "setup": "F R U' R' U R U R' F'"
   },
   {
    "id": "cll-O-1",
    "name": "Swap 1",
    "group": "Solved top",
    "alg": "R U2 R' U' R U2 L' U R' U' L",
    "alt": [],
    "note": "Top already done, two neighbours swapped: same as Ortega PBL 5.",
    "setup": "L' U R U' L U2 R' U R U2 R'"
   },
   {
    "id": "cll-O-2",
    "name": "Swap 2",
    "group": "Solved top",
    "alg": "F R U' R' U' R U R' F' R U R' U' R' F R F'",
    "alt": [],
    "note": "Top already done, opposite corners swapped: same as Ortega PBL 4.",
    "setup": "F R' F' R U R U' R' F R U' R' U R U R' F'"
   }
  ]
 },
 {
  "id": "eg1",
  "size": 2,
  "pic": "top",
  "short": "EG-1",
  "showBottom": true,
  "name": "EG-1 (bar on the bottom)",
  "source": "https://www.speedcubedb.com/a/2x2/EG1 (top-voted, taken 2026-12-06)",
  "cases": [
   {
    "id": "eg1-Sune-1",
    "name": "Sune 1",
    "group": "Sune",
    "alg": "U' L F' L2 U' L F U L' U L",
    "alt": [
     "R U R' U F R U' R2 F' R"
    ],
    "setup": "R' F R2 U R' F' U' R U' R'"
   },
   {
    "id": "eg1-Sune-2",
    "name": "Sune 2",
    "group": "Sune",
    "alg": "R U R' F2 U F R U R'",
    "alt": [
     "U F R' F' R F R U' R' U R' F' R",
     "U R' F R F U F2 R' F R"
    ],
    "setup": "R' F R U' R U R' F' R' F R F' U'"
   },
   {
    "id": "eg1-Sune-3",
    "name": "Sune 3",
    "group": "Sune",
    "alg": "F R' F' R U R' F' R2 U R'",
    "alt": [
     "F L' U' L U L' U' L R U R'",
     "U R' F R U2 R U' R2 F2 R F'"
    ],
    "setup": "R U' R' L' U L U' L' U L F'"
   },
   {
    "id": "eg1-Sune-4",
    "name": "Sune 4",
    "group": "Sune",
    "alg": "U F' R' F R2 U R' U' F R' F' R U",
    "alt": [
     "U F' R' F R2 U R' U' F R' F' R",
     "F' U R U' R' U F R U R'"
    ],
    "setup": "R' F R F' U R U' R2 F' R F U'"
   },
   {
    "id": "eg1-Sune-5",
    "name": "Sune 5",
    "group": "Sune",
    "alg": "R U' R' U R U' R' U F R U' R'",
    "alt": [
     "U2 L' U' L F U L' U' L U L' U' L"
    ],
    "setup": "L' U L U' L' U L U' F' L' U L U2"
   },
   {
    "id": "eg1-Sune-6",
    "name": "Sune 6",
    "group": "Sune",
    "alg": "R' F R2 U' R' U R U' R' F",
    "alt": [
     "L' U L2 F' L' U L F' L' F",
     "R' F R2 U' R' U L F' L' F"
    ],
    "setup": "F' L F L' U' L F L2 U' L"
   },
   {
    "id": "eg1-Antisune-1",
    "name": "Antisune 1",
    "group": "Antisune",
    "alg": "R' F R2 U R' F' U' R U' R'",
    "alt": [
     "U' L' U' L U' F' L' U L2 F L'"
    ],
    "setup": "L F' L2 U' L F U L' U L U"
   },
   {
    "id": "eg1-Antisune-2",
    "name": "Antisune 2",
    "group": "Antisune",
    "alg": "U R U' R' F' U' F2 R U' R'",
    "alt": [
     "U2 L' U' L F2 U' F' L' U' L",
     "R U' F2 R U2 R U' F"
    ],
    "setup": "L' U L F U F2 L' U L U2"
   },
   {
    "id": "eg1-Antisune-3",
    "name": "Antisune 3",
    "group": "Antisune",
    "alg": "F' R U R' U' R U R2 F' R",
    "alt": [
     "U' R U' R' U2 R' F R2 U2 R' F",
     "F' L F L' U' L F L2 U' L"
    ],
    "setup": "F' R U2 R2 F' R U2 R U R' U"
   },
   {
    "id": "eg1-Antisune-4",
    "name": "Antisune 4",
    "group": "Antisune",
    "alg": "R U' R' F' U' R U R' U' F",
    "alt": [
     "U F R U' R2 F' R U F' R U R'",
     "U' R' F R F' U R U' R2 F' R F"
    ],
    "setup": "R U' R' F U' R' F R2 U R' F' U'"
   },
   {
    "id": "eg1-Antisune-5",
    "name": "Antisune 5",
    "group": "Antisune",
    "alg": "R U R' F' U' R U R' U' R U R'",
    "alt": [
     "d U2 L' U L U' L' U L U L F L' F'",
     "U2 L' U L U' L' U L U L F L' F'"
    ],
    "setup": "F L F' L' U' L' U' L U L' U' L U2"
   },
   {
    "id": "eg1-Antisune-6",
    "name": "Antisune 6",
    "group": "Antisune",
    "alg": "R U' R2 F R U' R' F R F'",
    "alt": [
     "L F' L2 U L U' L' U L F'"
    ],
    "setup": "F L' U' L U L' U' L2 F L'"
   },
   {
    "id": "eg1-Pi-1",
    "name": "Pi 1",
    "group": "Pi",
    "alg": "U' F U' R' F R U' F2 R U R'",
    "alt": [
     "F2 R U R' U2 R U R' U' F",
     "R2 B2 R' U R' U' R U2 R U' R2"
    ],
    "setup": "F' U R U' R' U2 R U' R' F2"
   },
   {
    "id": "eg1-Pi-2",
    "name": "Pi 2",
    "group": "Pi",
    "alg": "R U' R2 F R2 U' R'",
    "alt": [
     "R U R2 F' R2 U R'",
     "R' F R2 U' R2 F R"
    ],
    "setup": "R U' R2 F R2 U' R'"
   },
   {
    "id": "eg1-Pi-3",
    "name": "Pi 3",
    "group": "Pi",
    "alg": "F R' F U' F2 R U R",
    "alt": [
     "F' R U2 R' F' U2 F R' F' R"
    ],
    "setup": "R' F R F' U2 F R U2 R' F"
   },
   {
    "id": "eg1-Pi-4",
    "name": "Pi 4",
    "group": "Pi",
    "alg": "R U' R' U R U' R' F R U' R'",
    "alt": [
     "F' R U R' U' R U R' F' R U R'"
    ],
    "setup": "R U' R' F R U' R' U R U' R' F"
   },
   {
    "id": "eg1-Pi-5",
    "name": "Pi 5",
    "group": "Pi",
    "alg": "R U' R2 F R U R U' R' U' R' F R F'",
    "alt": [
     "U' R U R' U R U' R2 F' R F R' F' R",
     "R' U' R' F2 U' R U2 F2 R"
    ],
    "setup": "R' F R F' R' F R2 U R' U' R U' R' U"
   },
   {
    "id": "eg1-Pi-6",
    "name": "Pi 6",
    "group": "Pi",
    "alg": "U' R' F' R U' R' F R2 U R' F' R U R'",
    "alt": [
     "U' R' F R F' R' F R2 U R' U' R U' R'",
     "F R U' R' F R U2 R' U F'"
    ],
    "setup": "R U R' U R U' R2 F' R F R' F' R U"
   },
   {
    "id": "eg1-H-1",
    "name": "H 1",
    "group": "H",
    "alg": "U' R' F R2 U' R' F R U R' F'",
    "alt": [
     "U' R' F R2 U' R2 U' F U R",
     "F' R' F R F R' F' R2 U R'"
    ],
    "setup": "R' U' F' U R2 U R2 F' R U"
   },
   {
    "id": "eg1-H-2",
    "name": "H 2",
    "group": "H",
    "alg": "U' F' U R U' R2 F2 R U' F",
    "alt": [
     "R2 U' R U' R' U R' U' R U' R2",
     "F R U' R2 F U' F2 U R"
    ],
    "setup": "R' U' F2 U F' R2 U R' F'"
   },
   {
    "id": "eg1-H-3",
    "name": "H 3",
    "group": "H",
    "alg": "U R' F R F' U2 F R U2 R' F",
    "alt": [
     "R' U' R' F2 U F' R F'"
    ],
    "setup": "F R' F U' F2 R U R"
   },
   {
    "id": "eg1-H-4",
    "name": "H 4",
    "group": "H",
    "alg": "U' R U R' F' R U R' U' R U R' U'",
    "alt": [
     "F' U R' F R F' U F2",
     "U' R U R' F' R U R' U' R U R'"
    ],
    "setup": "F2 U' F R' F' R U' F"
   },
   {
    "id": "eg1-U-1",
    "name": "U 1",
    "group": "U",
    "alg": "U2 R U R' U R U' R2 F' R2 U R' U",
    "alt": [
     "U2 R U R' U R U R2 F R2 U' R'",
     "U2 R U' R2 F R2 U R' U' R U' R' U"
    ],
    "setup": "R U R2 F' R2 U' R' U' R U' R' U2"
   },
   {
    "id": "eg1-U-2",
    "name": "U 2",
    "group": "U",
    "alg": "U2 y R' U R' U' R U' R' U' F2 R2",
    "alt": [
     "U' R U R' F' U' R U R' U' F R' F' R"
    ],
    "setup": "R2 F2 U R U R' U R U' R U D"
   },
   {
    "id": "eg1-U-3",
    "name": "U 3",
    "group": "U",
    "alg": "F' U2 R U2 R' U2 F",
    "alt": [
     "U2 R U' R2 F2 R F' U R U R'",
     "U y' R U R' F R2 F' R U' R'"
    ],
    "setup": "R U' R' U' F R' F2 R2 U R' U2"
   },
   {
    "id": "eg1-U-4",
    "name": "U 4",
    "group": "U",
    "alg": "R' F R F' R' F R2 U' R'",
    "alt": [
     "U2 R U' R' F R U' R2 F R",
     "U2 L F' L' F L F' L2 U L"
    ],
    "setup": "R' F' R2 U R' F' R U R' U2"
   },
   {
    "id": "eg1-U-5",
    "name": "U 5",
    "group": "U",
    "alg": "U2 R U' R' U R U' R' U' F R U' R'",
    "alt": [
     "U R' F R F' U R U' R' F R U' R'",
     "U2 L F' L' U L F' L' U L' U' L F"
    ],
    "setup": "R U R' F' R U R' U' F R' F' R U'"
   },
   {
    "id": "eg1-U-6",
    "name": "U 6",
    "group": "U",
    "alg": "R' F R U' R' F R U' R U R' F' U2",
    "alt": [
     "R' F R2 U' R' U y' R U R'",
     "U L F' L' F U' L' U L F' L' U L"
    ],
    "setup": "L' U' L F L' U' L U F' L F L' U'"
   },
   {
    "id": "eg1-T-1",
    "name": "T 1",
    "group": "T",
    "alg": "F R U' R2 F' R U R' F' R",
    "alt": [
     "F L F' L2 U' L U L' U' L",
     "U R2 U R U' R2 F R U2 R' F"
    ],
    "setup": "L' U L U' L' U L2 F L' F'"
   },
   {
    "id": "eg1-T-2",
    "name": "T 2",
    "group": "T",
    "alg": "F' R' F R2 U R' U' R U R'",
    "alt": [
     "U2 R U2 R' F R U' R' F' R U R'",
     "U2 R U' R' F R U' R' F R U R' F'"
    ],
    "setup": "R U' R' F R U R' F' R U2 R' U2"
   },
   {
    "id": "eg1-T-3",
    "name": "T 3",
    "group": "T",
    "alg": "R U' R2 F R U R U2 R'",
    "alt": [
     "R U2 R' U' R' F' R2 U R'",
     "U2 R' F R2 U' R' U' R' F2 R"
    ],
    "setup": "R U' R2 F R U R U2 R'"
   },
   {
    "id": "eg1-T-4",
    "name": "T 4",
    "group": "T",
    "alg": "U2 R' F R F' U R U' R' U F R U' R'",
    "alt": [
     "U' R' U F R2 U' R2 U' F U' R",
     "R2 B2 U' R' U' R U' R' U R'"
    ],
    "setup": "R' U F' U R2 U R2 F' U' R U"
   },
   {
    "id": "eg1-T-5",
    "name": "T 5",
    "group": "T",
    "alg": "R' F' R2 U R' F' R U R'",
    "alt": [
     "U2 R U R2 F' R F R' F' R",
     "U2 R U R2 F' R F R' F' R U2"
    ],
    "setup": "R' F R F' R' F R2 U' R' U2"
   },
   {
    "id": "eg1-T-6",
    "name": "T 6",
    "group": "T",
    "alg": "U' R U' R' U2 F R U2 R' F",
    "alt": [
     "U R' U' R U F2 U' F2 R U R",
     "U R' U' R U F2 U' F2 R U R"
    ],
    "setup": "R' U' R' F2 U F2 U' R' U R U'"
   },
   {
    "id": "eg1-L-1",
    "name": "L 1",
    "group": "L",
    "alg": "R U' R' U R U' R2 F' R F",
    "alt": [
     "U R U R' F' R U2 R' U2 R U R'",
     "U F R U' R' F' R U R' F' R U R'"
    ],
    "setup": "R U' R' U2 R U2 R' F R U' R' U'"
   },
   {
    "id": "eg1-L-2",
    "name": "L 2",
    "group": "L",
    "alg": "U' R' F R U' R' F R2 U R' F' U2",
    "alt": [
     "U' R' F R U' R' F R2 U R' F'"
    ],
    "setup": "F R U' R2 F' R U R' F' R U"
   },
   {
    "id": "eg1-L-3",
    "name": "L 3",
    "group": "L",
    "alg": "R' U R2 U' R2 U' F R2 U' R'",
    "alt": [],
    "setup": "R U R2 F' U R2 U R2 U' R"
   },
   {
    "id": "eg1-L-4",
    "name": "L 4",
    "group": "L",
    "alg": "R' F R2 U R' F' R U2 R'",
    "alt": [
     "R U2 R' F R U' R2 F' R"
    ],
    "setup": "R' F R2 U R' F' R U2 R'"
   },
   {
    "id": "eg1-L-5",
    "name": "L 5",
    "group": "L",
    "alg": "R U R' F' R U R' U' F R' F' R",
    "alt": [
     "U' R U R' F' U R U R' U' R U R' U'",
     "U F' R' F R U' R U R' U' R U R' U'"
    ],
    "setup": "U R U' R' U R U' R' U' F R U' R' U"
   },
   {
    "id": "eg1-L-6",
    "name": "L 6",
    "group": "L",
    "alg": "R' U2 F R U2 R U' R2 F",
    "alt": [
     "U' L' U' L F L' U' L U F' L F L'",
     "U2 F R U' R' U R' F' R U R' F' R"
    ],
    "setup": "L F' L' F U' L' U L F' L' U L U"
   },
   {
    "id": "eg1-O-1",
    "name": "Bar / Bar",
    "group": "Solved top",
    "alg": "R2 U' B2 U2 R2 U' R2",
    "alt": [],
    "note": "Top face already done: only the layers move (https://www.speedsolving.com/wiki/index.php?title=PBL).",
    "setup": "R2 U R2 U2 B2 U R2"
   },
   {
    "id": "eg1-O-2",
    "name": "None / Bar",
    "group": "Solved top",
    "alg": "R2 U R2 U' R2 U R2 U' R2",
    "alt": [],
    "note": "Top face already done: only the layers move (https://www.speedsolving.com/wiki/index.php?title=PBL).",
    "setup": "R2 U R2 U' R2 U R2 U' R2"
   },
   {
    "id": "eg1-O-3",
    "name": "Complete / Bar",
    "group": "Solved top",
    "alg": "R2 U' R' U R' F2 R F' R' F2",
    "alt": [],
    "note": "Top face already done: only the layers move (https://www.speedsolving.com/wiki/index.php?title=PBL).",
    "setup": "F2 R F R' F2 R U' R U R2"
   }
  ]
 },
 {
  "id": "eg2",
  "size": 2,
  "pic": "top",
  "short": "EG-2",
  "showBottom": true,
  "name": "EG-2 (no bar on the bottom)",
  "source": "https://www.speedcubedb.com/a/2x2/EG2 (top-voted, taken 2026-12-06)",
  "cases": [
   {
    "id": "eg2-Sune-1",
    "name": "Sune 1",
    "group": "Sune",
    "alg": "R2 F2 R U R U' R' F R' F' R2 U R' U' R",
    "alt": [
     "R' F R2 F' U' R' U' R2 U R B2 R2",
     "R' F R2 F' U' R' U' R2 U R F2 R2"
    ],
    "setup": "R2 F2 R' U' R2 U R U F R2 F' R"
   },
   {
    "id": "eg2-Sune-2",
    "name": "Sune 2",
    "group": "Sune",
    "alg": "R U R' U R U2 R B2 R2",
    "alt": [
     "R2 F2 R U2 R U R' U R",
     "R2 B2 R' U R' U R U2 R'"
    ],
    "setup": "R U2 R' U' R U' R B2 R2"
   },
   {
    "id": "eg2-Sune-3",
    "name": "Sune 3",
    "group": "Sune",
    "alg": "R U' R' F R' F' R' F2 R2",
    "alt": [
     "R U' R' F2 R2 F' L' U' L"
    ],
    "setup": "L' U L F R2 F2 R U R'"
   },
   {
    "id": "eg2-Sune-4",
    "name": "Sune 4",
    "group": "Sune",
    "alg": "F R' F' R U2 R U2 R B2 R2",
    "alt": [
     "F R2 F' R2 F' R U' R"
    ],
    "setup": "R2 B2 R' U2 R' U2 R' F R F'"
   },
   {
    "id": "eg2-Sune-5",
    "name": "Sune 5",
    "group": "Sune",
    "alg": "R' U R' F R2 U' F R' F'",
    "alt": [
     "R' F R' F2 R U R U R' U R",
     "R' U R' F R2 D' R U' R'"
    ],
    "setup": "R' U' R U' R' U' R' F2 R F' R"
   },
   {
    "id": "eg2-Sune-6",
    "name": "Sune 6",
    "group": "Sune",
    "alg": "R2 B2 R' U' R' F R' F' R",
    "alt": [
     "R2 B2 R' U' L' U R' U' L",
     "R U' R U' R' U R' U' F R' F' R2 B2 R2"
    ],
    "setup": "L' U R U' L U R B2 R2"
   },
   {
    "id": "eg2-Antisune-1",
    "name": "Antisune 1",
    "group": "Antisune",
    "alg": "F R2 U R' U2 R U R2 U F'",
    "alt": [
     "U2 R' U2 R2 U' R' U R' F R F R2"
    ],
    "setup": "R2 F' R' F' R U' R U R2 U2 R U2"
   },
   {
    "id": "eg2-Antisune-2",
    "name": "Antisune 2",
    "group": "Antisune",
    "alg": "R' U' R U' R' U2 R' F2 R2",
    "alt": [
     "U2 R' F' R U' R' F2 R' F2 R2"
    ],
    "setup": "R2 F2 R F2 R U R' F R U2"
   },
   {
    "id": "eg2-Antisune-3",
    "name": "Antisune 3",
    "group": "Antisune",
    "alg": "U2 R' F R F' R U R B2 R2",
    "alt": [
     "U2 L' U R U' L U R B2 R2",
     "L' U L F' R U R B2 R2"
    ],
    "setup": "R2 B2 R' U' L' U R' U' L U2"
   },
   {
    "id": "eg2-Antisune-4",
    "name": "Antisune 4",
    "group": "Antisune",
    "alg": "U2 F' L F L' U2 L' U2 L' B2 L2",
    "alt": [
     "R' U R' F R2 F R2 F'",
     "F' R U R' U2 R' F2 R' F2 R2"
    ],
    "setup": "F R2 F' R2 F' R U' R"
   },
   {
    "id": "eg2-Antisune-5",
    "name": "Antisune 5",
    "group": "Antisune",
    "alg": "R' U' R U' R' U' R' F2 R F' R",
    "alt": [
     "F R F' U R2 F' R U' R",
     "R U2 R' U2 R' F R F R2 F2"
    ],
    "setup": "R' U R' F R2 U' F R' F'"
   },
   {
    "id": "eg2-Antisune-6",
    "name": "Antisune 6",
    "group": "Antisune",
    "alg": "R2 F2 R F R F' R U R'",
    "alt": [
     "R2 F2 R U L U' R U L'",
     "R U2 R' U' R U' R F2 R U R' F2 R F' R' F2 R2"
    ],
    "setup": "L U' R' U L' U' R' F2 R2"
   },
   {
    "id": "eg2-Pi-1",
    "name": "Pi 1",
    "group": "Pi",
    "alg": "F U' R U2 R U' R' U R' F'",
    "alt": [
     "R' U' R' F R F' R U' R' U2 R' F2 R2",
     "F2 U' F2 R U2 R F2 U' R2"
    ],
    "setup": "R2 F2 R U2 R U R' F R' F' R U R"
   },
   {
    "id": "eg2-Pi-2",
    "name": "Pi 2",
    "group": "Pi",
    "alg": "R U2 R2 U R' F2 R2 F'",
    "alt": [
     "R U' R2 U R2 U R2 U' R' F2 R2",
     "R' U2 R2 U' R' F2 R2 F'"
    ],
    "setup": "R2 F2 R U R2 U' R2 U' R2 U R'"
   },
   {
    "id": "eg2-Pi-3",
    "name": "Pi 3",
    "group": "Pi",
    "alg": "U F R2 U' R2 U R2 U R2 F R2 F2 U2",
    "alt": [
     "R' F' U R' F R2 U2 R' U R",
     "R U' R U' R' U R' F R2 F R2 F2"
    ],
    "setup": "R' U' R U2 R2 F' R U' F R"
   },
   {
    "id": "eg2-Pi-4",
    "name": "Pi 4",
    "group": "Pi",
    "alg": "R' F R F' R U' R' U' R U' R F2 R2",
    "alt": [
     "U R U' F U' F' R F2 U2 R' U",
     "R U' R' F L' U L U R' F R' F2 R2"
    ],
    "setup": "U' R U2 F2 R' F U F' U R' U'"
   },
   {
    "id": "eg2-Pi-5",
    "name": "Pi 5",
    "group": "Pi",
    "alg": "U' R' F' R' F2 R2 U R' U2 R U",
    "alt": [
     "R' F' R' F2 R2 U R' U2 R",
     "U F U R U' R' U R U' R2 F' R U R U' R F2 R2 U'"
    ],
    "setup": "R' U2 R U' R2 F2 R F R"
   },
   {
    "id": "eg2-Pi-6",
    "name": "Pi 6",
    "group": "Pi",
    "alg": "U R' U2 R U' R2 F2 R F R U'",
    "alt": [
     "R' U2 R U' R2 F2 R F R",
     "R U2 R' U' R U R' U2 R' F R F' R2 F2 R2"
    ],
    "setup": "R' F' R' F2 R2 U R' U2 R"
   },
   {
    "id": "eg2-H-1",
    "name": "H 1",
    "group": "H",
    "alg": "R2 F U2 F2 R2 F' R2",
    "alt": [
     "R U' R' F R' F' R2 U' R' F R' F' R' F2 R2",
     "U F R U R' U' R U R' U' R U R' U' F' R2 F2 R2 U'"
    ],
    "setup": "R2 F2 R F R F' R U R2 F R F' R U R'"
   },
   {
    "id": "eg2-H-2",
    "name": "H 2",
    "group": "H",
    "alg": "R2 B2 U2 R' U2 R2",
    "alt": [
     "R2 U2 R U2 B2 R2",
     "R2 U2 R U2 F2 R2"
    ],
    "setup": "R2 B2 U2 R' U2 R2"
   },
   {
    "id": "eg2-H-3",
    "name": "H 3",
    "group": "H",
    "alg": "R' U' R U2 R2 F' R U' F R",
    "alt": [
     "R' U' F R U' R U R' U2 R' F",
     "R U R' U R U R' F R' F' R' F2 R2"
    ],
    "setup": "F' R U2 R U' R' U R' F' U R"
   },
   {
    "id": "eg2-H-4",
    "name": "H 4",
    "group": "H",
    "alg": "R U2 B2 R' U R U' B R'",
    "alt": [
     "F R2 U' R2 U' R2 U R2 F R2 F2"
    ],
    "setup": "R B' U R' U' R B2 U2 R'"
   },
   {
    "id": "eg2-U-1",
    "name": "U 1",
    "group": "U",
    "alg": "R2 U2 R U R' U F' R U' R",
    "alt": [
     "F U' R U2 R U' R' U2 R' U' F'",
     "R' U R' F U' R U' R U2 R2"
    ],
    "setup": "F U R U2 R U R' U2 R' U F'"
   },
   {
    "id": "eg2-U-2",
    "name": "U 2",
    "group": "U",
    "alg": "F U R U' R' F R2 F2",
    "alt": [],
    "setup": "F2 R2 F' R U R' U' F'"
   },
   {
    "id": "eg2-U-3",
    "name": "U 3",
    "group": "U",
    "alg": "R' F' U' R U2 R' U F R",
    "alt": [
     "R' U' R U R' F2 R U' R' U R",
     "R U R' U' R B2 R' U R U' R'"
    ],
    "setup": "R' U' R U R' F2 R U' R' U R"
   },
   {
    "id": "eg2-U-4",
    "name": "U 4",
    "group": "U",
    "alg": "R' F' U' F U2 L' U2 R U' L",
    "alt": [
     "R2 F2 R U R U2 R2 F R F' R"
    ],
    "setup": "R' F R' F' R2 U2 R' U' R' F2 R2"
   },
   {
    "id": "eg2-U-5",
    "name": "U 5",
    "group": "U",
    "alg": "R2 B2 R' U R' U' R' F R F'",
    "alt": [
     "U2 R2 B2 R' U R' U' R' F R F' U2",
     "R' U R' F R F' R U2 R' U R' F2 R2"
    ],
    "setup": "U2 F R' F' R U R U' R B2 R2 U2"
   },
   {
    "id": "eg2-U-6",
    "name": "U 6",
    "group": "U",
    "alg": "R2 F2 R F' R U L F' L' F",
    "alt": [
     "R2 B2 R2 F R F' R U R' U' R'",
     "R U' R2 F R F' R U R' U' R U R F2 R2"
    ],
    "setup": "R2 F2 R' U' R' U R U' R' F R' F' R2 U R'"
   },
   {
    "id": "eg2-T-1",
    "name": "T 1",
    "group": "T",
    "alg": "R' F' R U R U' R' F' R2 F2",
    "alt": [],
    "setup": "F2 R2 F R U R' U' R' F R"
   },
   {
    "id": "eg2-T-2",
    "name": "T 2",
    "group": "T",
    "alg": "F U' R2 U' R' U R2 F'",
    "alt": [
     "F R' U2 R' U' R U2 F'",
     "R U R' U' R' F R F' R2 F2 R2"
    ],
    "setup": "F U2 R' U R U2 R F'"
   },
   {
    "id": "eg2-T-3",
    "name": "T 3",
    "group": "T",
    "alg": "R' U R U2 R2 F' R U' R",
    "alt": [
     "R' U R' F U' R U R2",
     "R U2 R' U' R U' R2 U2 R U R' U R' F2 R2 U'"
    ],
    "setup": "R2 U' R' U F' R U' R"
   },
   {
    "id": "eg2-T-4",
    "name": "T 4",
    "group": "T",
    "alg": "R2 F2 R U' F R' F' R U R",
    "alt": [
     "U R U2 R2 F R F' R U' R' U R U2 R F2 R2 U",
     "R2 B2 R2 F R U R' U' F'"
    ],
    "setup": "U' R2 F2 R' U2 R' U' R U R' F R' F' R2 U2 R' U'"
   },
   {
    "id": "eg2-T-5",
    "name": "T 5",
    "group": "T",
    "alg": "R' U2 R U' R' F R' F R F' R",
    "alt": [
     "R' U R U2 R2 F R F' R' F2 R2",
     "R' F2 R U' R' U R' F R U' R"
    ],
    "setup": "R2 F2 R F R' F' R2 U2 R' U' R"
   },
   {
    "id": "eg2-T-6",
    "name": "T 6",
    "group": "T",
    "alg": "R' U2 R' F2 R F2 R",
    "alt": [
     "U R' U2 R' F2 R F2 R U"
    ],
    "setup": "U' R' F2 R' F2 R U2 R U'"
   },
   {
    "id": "eg2-L-1",
    "name": "L 1",
    "group": "L",
    "alg": "U L2 B2 L U' L' U L F' L F",
    "alt": [
     "R2 B2 R2 F R' F' R U R U' R'",
     "R' U' R' F' R U' R U' R' F R"
    ],
    "setup": "R' F' R U R' U R' F R U R"
   },
   {
    "id": "eg2-L-2",
    "name": "L 2",
    "group": "L",
    "alg": "F2 R2 F R U R' U' R' F R",
    "alt": [
     "R2 B2 R' U R U' R' F R' F'",
     "U2 F' R U R' U' R' F R U R' F R' F2 R U' R"
    ],
    "setup": "R' U R' F2 R F' R U' R' F' R U R U' R' F U2"
   },
   {
    "id": "eg2-L-3",
    "name": "L 3",
    "group": "L",
    "alg": "R2 U' R U2 R' U2 R U' F2 R2",
    "alt": [
     "R' U' F2 R U2 R' U2 F R",
     "R2 F2 R U R' U2 R U' R' U R U' R2"
    ],
    "setup": "R' F' U2 R U2 R' F2 U R"
   },
   {
    "id": "eg2-L-4",
    "name": "L 4",
    "group": "L",
    "alg": "R' U L' U2 R' F R U' R' U' F' x2",
    "alt": [
     "R U2 R2 F R F' R U2 R B2 R2",
     "R' U' R U R' F' R U R' U' R' F' R2"
    ],
    "setup": "B D R D R' B' R D2 L D' R' L2"
   },
   {
    "id": "eg2-L-5",
    "name": "L 5",
    "group": "L",
    "alg": "F R' F' R U R U' R B2 R2",
    "alt": [],
    "setup": "R2 B2 R' U R' U' R' F R F'"
   },
   {
    "id": "eg2-L-6",
    "name": "L 6",
    "group": "L",
    "alg": "F' R U R' U' R' F R' F2 R2",
    "alt": [],
    "setup": "R2 F2 R F' R U R U' R' F"
   },
   {
    "id": "eg2-O-1",
    "name": "Bar / None",
    "group": "Solved top",
    "alg": "R U' R F2 R' U R'",
    "alt": [],
    "note": "Top face already done: only the layers move (https://www.speedsolving.com/wiki/index.php?title=PBL).",
    "setup": "R U' R F2 R' U R'"
   },
   {
    "id": "eg2-O-2",
    "name": "None / None",
    "group": "Solved top",
    "alg": "R2 F2 R2",
    "alt": [],
    "note": "Top face already done: only the layers move (https://www.speedsolving.com/wiki/index.php?title=PBL).",
    "setup": "R2 F2 R2"
   },
   {
    "id": "eg2-O-3",
    "name": "Complete / None",
    "group": "Solved top",
    "alg": "F R2 U2 R' U R U2 R2 F R F' R' F'",
    "alt": [],
    "note": "Top face already done: only the layers move (https://www.speedsolving.com/wiki/index.php?title=PBL).",
    "setup": "F R F R' F' R2 U2 R' U' R U2 R2 F'"
   }
  ]
 },
 {
  "id": "lbl",
  "size": 3,
  "pic": "iso",
  "mask": "f2l",
  "short": "Layers",
  "name": "First two layers, piece by piece",
  "source": "The classic layer by layer method and the cross in 2 steps (speedsolving.com wiki: https://www.speedsolving.com/wiki/index.php?title=Layer_by_layer and https://www.speedsolving.com/wiki/index.php?title=2-look_OLL); every list is proven by the app's own cube",
  "titles": {
   "corner": "First layer corners",
   "edge": "Middle layer edges"
  },
  "cases": [
   {
    "id": "lbl-corner-right",
    "name": "Corner: {D} looks right",
    "group": "corner",
    "cls": "R",
    "alg": "R U R'",
    "alt": [],
    "mask": "first",
    "setup": "R U' R'"
   },
   {
    "id": "lbl-corner-front",
    "name": "Corner: {D} looks at you",
    "group": "corner",
    "cls": "F",
    "alg": "F' U' F",
    "alt": [],
    "mask": "first",
    "setup": "F' U F"
   },
   {
    "id": "lbl-corner-up",
    "name": "Corner: {D} looks up",
    "group": "corner",
    "cls": "U",
    "alg": "R U2 R' U' R U R'",
    "alt": [],
    "mask": "first",
    "setup": "R U' R' U R U2 R'"
   },
   {
    "id": "lbl-edge-right",
    "name": "Edge: goes right",
    "group": "edge",
    "cls": "R",
    "alg": "U R U' R' U' F' U F",
    "alt": [],
    "setup": "F' U' F U R U R' U'"
   },
   {
    "id": "lbl-edge-left",
    "name": "Edge: goes left",
    "group": "edge",
    "cls": "L",
    "alg": "U' L' U L U F U' F'",
    "alt": [],
    "setup": "F U F' U' L' U' L U"
   }
  ]
 },
 {
  "id": "cross",
  "size": 3,
  "pic": "oll",
  "short": "Cross",
  "name": "Cross on top",
  "source": "The classic layer by layer method and the cross in 2 steps (speedsolving.com wiki: https://www.speedsolving.com/wiki/index.php?title=Layer_by_layer and https://www.speedsolving.com/wiki/index.php?title=2-look_OLL); every list is proven by the app's own cube",
  "cases": [
   {
    "id": "lbl-cross-line",
    "name": "Line",
    "group": "cross",
    "cls": "line",
    "alg": "F R U R' U' F'",
    "alt": [],
    "setup": "F U R U' R' F'"
   },
   {
    "id": "lbl-cross-l",
    "name": "Small L",
    "group": "cross",
    "cls": "L",
    "alg": "f R U R' U' f'",
    "alt": [],
    "setup": "B L U L' U' B'"
   },
   {
    "id": "lbl-cross-dot",
    "name": "Dot",
    "group": "cross",
    "cls": "dot",
    "alg": "F R U R' U' F' f R U R' U' f'",
    "alt": [],
    "setup": "B L U L' U' B' F U R U' R' F'"
   }
  ]
 },
 {
  "id": "f2l",
  "size": 3,
  "pic": "iso",
  "mask": "f2l",
  "short": "F2L",
  "name": "First two layers (F2L)",
  "source": "https://www.speedcubedb.com/a/3x3/F2L (top-voted, taken 2026-12-24)",
  "cases": [
   {
    "id": "f2l-f2l-1",
    "name": "F2L 1",
    "group": "Free Pairs",
    "alg": "U R U' R'",
    "alt": [
     "R' F R F'",
     "y' r' U' R U M'",
     "y U F' L F L2 U L"
    ],
    "setup": "R U R' U'"
   },
   {
    "id": "f2l-f2l-2",
    "name": "F2L 2",
    "group": "Free Pairs",
    "alg": "F R' F' R",
    "alt": [
     "y' U' R' U R",
     "U' F' U F",
     "y U' L' U L"
    ],
    "setup": "R' F R F'"
   },
   {
    "id": "f2l-f2l-3",
    "name": "F2L 3",
    "group": "Free Pairs",
    "alg": "F' U' F",
    "alt": [
     "y' R' U' R",
     "y L' U' L",
     "S U R U' R' S'"
    ],
    "setup": "F' U F"
   },
   {
    "id": "f2l-f2l-4",
    "name": "F2L 4",
    "group": "Free Pairs",
    "alg": "R U R'",
    "alt": [
     "y' f R f'",
     "y F U F'",
     "y2 L U L'"
    ],
    "setup": "R U' R'"
   },
   {
    "id": "f2l-f2l-5",
    "name": "F2L 5",
    "group": "Disconnected Pairs",
    "alg": "U' R U R' U2 R U' R'",
    "alt": [
     "F2 L' U' L U F2",
     "U' R U R' U' R U2 R'",
     "U' R U R' U R' F R F'"
    ],
    "setup": "R U R' U2 R U' R' U"
   },
   {
    "id": "f2l-f2l-6",
    "name": "F2L 6",
    "group": "Disconnected Pairs",
    "alg": "U' r U' R' U R U r'",
    "alt": [
     "y' U R' U' R U2 R' U R",
     "d R' U' R U2 R' U R",
     "y U L' U' L U2 L' U L"
    ],
    "setup": "L F' R' F' R F L' U"
   },
   {
    "id": "f2l-f2l-7",
    "name": "F2L 7",
    "group": "Disconnected Pairs",
    "alg": "U' R U2 R' U' R U2 R'",
    "alt": [
     "M' U' M U2 r U' r'",
     "U' R U2 R' U2 R U' R'",
     "U' R U2 R' U R' F R F'"
    ],
    "setup": "R U2 R' U R U2 R' U"
   },
   {
    "id": "f2l-f2l-8",
    "name": "F2L 8",
    "group": "Disconnected Pairs",
    "alg": "r' U2 R2 U R2 U r",
    "alt": [
     "d R' U2 R U R' U2 R",
     "y' U R' U2 R U2 R' U R",
     "y U L' U2 L U2 L' U L"
    ],
    "setup": "L' B' R2 B' R2 B2 L"
   },
   {
    "id": "f2l-f2l-9",
    "name": "F2L 9",
    "group": "Disconnected Pairs",
    "alg": "U' R U' R' U F' U' F",
    "alt": [
     "F R U R' U' F' R U' R'",
     "U' R U' R' d R' U' R",
     "d R' U' R U' R' U' R"
    ],
    "setup": "F' U F U' R U R' U"
   },
   {
    "id": "f2l-f2l-10",
    "name": "F2L 10",
    "group": "Disconnected Pairs",
    "alg": "U' R U R' U R U R'",
    "alt": [
     "U2 R U' R' U' R U R'",
     "d R' U R d' R U R'",
     "y' U R' U R U' f R f'"
    ],
    "setup": "R U' R' U' R U' R' U"
   },
   {
    "id": "f2l-f2l-11",
    "name": "F2L 11",
    "group": "Connected Pairs",
    "alg": "U' R U2 R' U F' U' F",
    "alt": [
     "y' R U2 R2 U' R2 U' R'",
     "U' R U2 R' d R' U' R",
     "F' U L' U2 L U2 F"
    ],
    "setup": "F' U F U' R U2 R' U"
   },
   {
    "id": "f2l-f2l-12",
    "name": "F2L 12",
    "group": "Connected Pairs",
    "alg": "R U' R' U R U' R' U2 R U' R'",
    "alt": [
     "R' U2 R2 U R2 U R",
     "U F' U2 F U' R U R'",
     "U R U' R' U' R U R' U' R U R'"
    ],
    "setup": "R U R' U2 R U R' U' R U R'"
   },
   {
    "id": "f2l-f2l-13",
    "name": "F2L 13",
    "group": "Connected Pairs",
    "alg": "y' U R' U R U' R' U' R",
    "alt": [
     "M' U' R U R' U2 R U' r'",
     "d R' U R U' R' U' R",
     "R U' R' U R' F R F' R U' R'"
    ],
    "setup": "F' U F U F' U' F U'"
   },
   {
    "id": "f2l-f2l-14",
    "name": "F2L 14",
    "group": "Connected Pairs",
    "alg": "U' R U' R' U R U R'",
    "alt": [
     "R U2 R' U2 R U R' U2 R U' R'",
     "U' R2 D R' U R D' R2",
     "U2 R2 U R' U R U2 R2"
    ],
    "setup": "R U' R' U' R U R' U"
   },
   {
    "id": "f2l-f2l-15",
    "name": "F2L 15",
    "group": "Connected Pairs",
    "alg": "R U R' U2 R U' R' U R U' R'",
    "alt": [
     "M U r U' r' U' M'",
     "R' D' R U' R' D R U R U' R'",
     "F' U F U2 R U R'"
    ],
    "setup": "R U R' U' R U R' U2 R U' R'"
   },
   {
    "id": "f2l-f2l-16",
    "name": "F2L 16",
    "group": "Connected Pairs",
    "alg": "R U' R' U2 F' U' F",
    "alt": [
     "R U' R' U2 y' R' U' R",
     "U M' U R U' r' U' R U R'",
     "R U' R' U d R' U' R"
    ],
    "setup": "F' U F U2 R U R'"
   },
   {
    "id": "f2l-f2l-17",
    "name": "F2L 17",
    "group": "Connected Pairs",
    "alg": "R U2 R' U' R U R'",
    "alt": [
     "y2 L U2 L' U' L U L'",
     "R U R' U' R U2 R' U2 R U R'",
     "y L F' L' F L' U L U' L' U L"
    ],
    "setup": "R U' R' U R U2 R'"
   },
   {
    "id": "f2l-f2l-18",
    "name": "F2L 18",
    "group": "Connected Pairs",
    "alg": "y' R' U2 R U R' U' R",
    "alt": [
     "y L' U2 L U L' U' L",
     "F' U2 F U F' U' F",
     "R' F R F' R U' R' U R U' R'"
    ],
    "setup": "F' U F U' F' U2 F"
   },
   {
    "id": "f2l-f2l-19",
    "name": "F2L 19",
    "group": "Disconnected Pairs",
    "alg": "U R U2 R' U R U' R'",
    "alt": [
     "U R U2 R2 F R F'",
     "d f R2 f' U f R' f'",
     "R U' R' U R U' R' U R U R'"
    ],
    "setup": "R U R' U' R U2 R' U'"
   },
   {
    "id": "f2l-f2l-20",
    "name": "F2L 20",
    "group": "Disconnected Pairs",
    "alg": "y' U' R' U2 R U' R' U R",
    "alt": [
     "U' R U' R2 F R F' R U' R'",
     "y U' L' U2 L U' L' U L",
     "U' F' U2 F U' F' U F"
    ],
    "setup": "F' U' F U F' U2 F U"
   },
   {
    "id": "f2l-f2l-21",
    "name": "F2L 21",
    "group": "Disconnected Pairs",
    "alg": "U2 R U R' U R U' R'",
    "alt": [
     "R U' R' U2 R U R'",
     "R B U2 B' R'",
     "y' f R' f' U2 f R f'"
    ],
    "setup": "R U R' U' R U' R' U2"
   },
   {
    "id": "f2l-f2l-22",
    "name": "F2L 22",
    "group": "Disconnected Pairs",
    "alg": "r U' r' U2 r U r'",
    "alt": [
     "F' L' U2 L F",
     "y' U2 R' U' R U' R' U R",
     "y U2 L' U' L U' L' U L"
    ],
    "setup": "L F' L' U2 L F L'"
   },
   {
    "id": "f2l-f2l-23",
    "name": "F2L 23",
    "group": "Connected Pairs",
    "alg": "U R U' R' U' R U' R' U R U' R'",
    "alt": [
     "R U R' U2 R U R' U' R U R'",
     "U2 R2 U2 R' U' R U' R2",
     "R U' R2 D' R U2 R' D R"
    ],
    "setup": "R U R' U' R U R' U R U R' U'"
   },
   {
    "id": "f2l-f2l-24",
    "name": "F2L 24",
    "group": "Connected Pairs",
    "alg": "F U R U' R' F' R U' R'",
    "alt": [
     "U' R U R2 F R F' R U' R'",
     "y' R' U' R U2 R' U' R U R' U' R",
     "U F' L' U L F R U R'"
    ],
    "setup": "R U R' F R U R' U' F'"
   },
   {
    "id": "f2l-f2l-25",
    "name": "F2L 25",
    "group": "Corner In Slot",
    "alg": "U' R' F R F' R U R'",
    "alt": [
     "R' F' R U R U' R' F",
     "U' F' U F U R U' R'",
     "l' U' l U l F' l' F"
    ],
    "setup": "R U' R' F R' F' R U"
   },
   {
    "id": "f2l-f2l-26",
    "name": "F2L 26",
    "group": "Corner In Slot",
    "alg": "U R U' R' F R' F' R",
    "alt": [
     "R S' R' U R S R'",
     "U R U R' U' y L' U' L",
     "U R U' R' U' F' U F"
    ],
    "setup": "R' F R F' R U R' U'"
   },
   {
    "id": "f2l-f2l-27",
    "name": "F2L 27",
    "group": "Corner In Slot",
    "alg": "R U' R' U R U' R'",
    "alt": [
     "F' U' F U2 R U' R'",
     "y' f R' f' U f R' f'",
     "y' f R' f' r' U' R U M'"
    ],
    "setup": "R U R' U' R U R'"
   },
   {
    "id": "f2l-f2l-28",
    "name": "F2L 28",
    "group": "Corner In Slot",
    "alg": "R U R' U' F R' F' R",
    "alt": [
     "y L' U L U' L' U L",
     "F' U F U' F' U F",
     "y' R' U R U' R' U R"
    ],
    "setup": "R' F R F' U R U' R'"
   },
   {
    "id": "f2l-f2l-29",
    "name": "F2L 29",
    "group": "Corner In Slot",
    "alg": "R' F R F' U R U' R'",
    "alt": [
     "y L' U' L U L' U' L",
     "y' R' U' R U R' U' R",
     "R' F R F' R' F R F'"
    ],
    "setup": "R U R' U' F R' F' R"
   },
   {
    "id": "f2l-f2l-30",
    "name": "F2L 30",
    "group": "Corner In Slot",
    "alg": "R U R' U' R U R'",
    "alt": [
     "U' R U2 R' U2 R U R'",
     "U' F R' F' R2 U R'",
     "U2 F' U F R U R'"
    ],
    "setup": "R U' R' U R U' R'"
   },
   {
    "id": "f2l-f2l-31",
    "name": "F2L 31",
    "group": "Edge In Slot",
    "alg": "U' R' F R F' R U' R'",
    "alt": [
     "R U' R' U y' R' U R",
     "F' U F R U2 R'",
     "R U' R' U y L' U L"
    ],
    "setup": "R U R' F R' F' R U"
   },
   {
    "id": "f2l-f2l-32",
    "name": "F2L 32",
    "group": "Edge In Slot",
    "alg": "U R U' R' U R U' R' U R U' R'",
    "alt": [
     "R U R' U' R U R' U' R U R'",
     "R2 U R2 U R2 U2 R2",
     "U' F R' F' R U' R U R'"
    ],
    "setup": "R U' R' U R U' R' U R U' R'"
   },
   {
    "id": "f2l-f2l-33",
    "name": "F2L 33",
    "group": "Edge In Slot",
    "alg": "U' R U' R' U2 R U' R'",
    "alt": [
     "y R' D R U' R' D' R",
     "R U R' U' R U' R' U R U' R'",
     "U' R U' R' U' R U2 R'"
    ],
    "setup": "R U R' U2 R U R' U"
   },
   {
    "id": "f2l-f2l-34",
    "name": "F2L 34",
    "group": "Edge In Slot",
    "alg": "U R U R' U2 R U R'",
    "alt": [
     "U' R U2 R' U R U R'",
     "U R' D' R U' R' D R",
     "y U L' U L U2 L' U L"
    ],
    "setup": "R U' R' U2 R U' R' U'"
   },
   {
    "id": "f2l-f2l-35",
    "name": "F2L 35",
    "group": "Edge In Slot",
    "alg": "U' R U R' U F' U' F",
    "alt": [
     "U' R U R' d R' U' R",
     "U2 R U R' F R' F' R",
     "U' R U R' U y' R' U' R"
    ],
    "setup": "F' U F U' R U' R' U"
   },
   {
    "id": "f2l-f2l-36",
    "name": "F2L 36",
    "group": "Edge In Slot",
    "alg": "U F' U' F U' R U R'",
    "alt": [
     "U2 R' F R F' U2 R U R'",
     "R U R' U R U R' U' F' U' F",
     "R2 u R U R' U' u' R' U R'"
    ],
    "setup": "R U' R' U F' U F U'"
   },
   {
    "id": "f2l-f2l-37",
    "name": "F2L 37",
    "group": "Pieces In Slot",
    "alg": "R2 U2 F R2 F' U2 R' U R'",
    "alt": [
     "R' F R F' R U' R' U R U' R' U2 R U' R'",
     "R U2 R' U R U2 R' U F' U' F",
     "R U R' U2 R U2 R' U y' R' U' R"
    ],
    "setup": "R U' R U2 F R2 F' U2 R2"
   },
   {
    "id": "f2l-f2l-38",
    "name": "F2L 38",
    "group": "Pieces In Slot",
    "alg": "R U' R' U' R U R' U2 R U' R'",
    "alt": [
     "R U R' U' R U2 R' U' R U R'",
     "R2 U2 R' U' R U' R' U2 R'",
     "R U' R' U' R U R' U' R U2 R'"
    ],
    "setup": "R U R' U2 R U' R' U R U R'"
   },
   {
    "id": "f2l-f2l-39",
    "name": "F2L 39",
    "group": "Pieces In Slot",
    "alg": "R U' R' U R U2 R' U R U' R'",
    "alt": [
     "R U2 R U R' U R U2 R2",
     "R U R' U2 R U' R' U R U R'",
     "R U2 R' U R U' R' U R U R'"
    ],
    "setup": "R U R' U' R U2 R' U' R U R'"
   },
   {
    "id": "f2l-f2l-40",
    "name": "F2L 40",
    "group": "Pieces In Slot",
    "alg": "r U' r' U2 r U r' R U R'",
    "alt": [
     "F' L' U2 L F R U R'",
     "R U' R' F R U R' U' F' R U' R'",
     "R U' R' U' R U' R' U y' R' U' R"
    ],
    "setup": "R U' R' L F' L' U2 L F L'"
   },
   {
    "id": "f2l-f2l-41",
    "name": "F2L 41",
    "group": "Pieces In Slot",
    "alg": "R U' R' r U' r' U2 r U r'",
    "alt": [
     "R U' R' F' L' U2 L F",
     "R U R' U' y M U' R' F R U M'",
     "R U R' U' R U' R' U2 y' R' U' R"
    ],
    "setup": "L F' L' U2 L F L' R U R'"
   }
  ]
 },
 {
  "id": "oll3",
  "size": 3,
  "pic": "oll",
  "short": "OLL",
  "name": "Top face (OLL)",
  "titles": {
   "OCLL": "Cross done (OCLL)"
  },
  "source": "https://www.speedcubedb.com/a/3x3/OLL (top-voted, taken 2026-12-24)",
  "cases": [
   {
    "id": "oll3-oll-1",
    "name": "OLL 1",
    "group": "Dot Case",
    "alg": "R U2 R2 F R F' U2 R' F R F'",
    "alt": [
     "y R U' R2 D' r U' r' D R2 U R'",
     "f R U R' U' R f' U' r' U' R U M'",
     "L' U2 L2 F' L' F U2 L F' L' F"
    ],
    "setup": "F' L F L' U2 F' L F L2 U2 L"
   },
   {
    "id": "oll3-oll-2",
    "name": "OLL 2",
    "group": "Dot Case",
    "alg": "R U' R2 D' r U r' D R2 U R'",
    "alt": [
     "y F R U R' U' S R U R' U' f'",
     "y2 r U r' U2 R U2 R' U2 r U' r'",
     "y F R U R' U' F' f R U R' U' f'"
    ],
    "setup": "R U' R2 D' L F' L' D R2 U R'"
   },
   {
    "id": "oll3-oll-3",
    "name": "OLL 3",
    "group": "Dot Case",
    "alg": "f R U R' U' f' U' F R U R' U' F'",
    "alt": [
     "y2 R' F2 R2 U2 R' F R U2 R2 F2 R",
     "y r' R2 U R' U r U2 r' U M'",
     "y M R U R' U r U2 r' U M'"
    ],
    "setup": "F U R U' R' F' U B L U L' U' B'"
   },
   {
    "id": "oll3-oll-4",
    "name": "OLL 4",
    "group": "Dot Case",
    "alg": "R' F2 R2 U2 R' F' R U2 R2 F2 R",
    "alt": [
     "f R U R' U' f' U F R U R' U' F'",
     "y R' F R F' U' S R' U' R U R S'",
     "y2 F U R U' R' F' U' F R U R' U' F'"
    ],
    "setup": "R' F2 R2 U2 R' F R U2 R2 F2 R"
   },
   {
    "id": "oll3-oll-5",
    "name": "OLL 5",
    "group": "Square Shapes",
    "alg": "r' U2 R U R' U r",
    "alt": [
     "y2 l' U2 L U L' U l",
     "y2 R' F2 r U r' F R",
     "y2 R' F2 L F L' F R"
    ],
    "setup": "L' B' R B' R' B2 L"
   },
   {
    "id": "oll3-oll-6",
    "name": "OLL 6",
    "group": "Square Shapes",
    "alg": "r U2 R' U' R U' r'",
    "alt": [
     "F U' R2 D R' U' R D' R2 U F'",
     "y2 l U2 L' U' L U' l'",
     "L F2 l' U' l F' L'"
    ],
    "setup": "L F R' F R F2 L'"
   },
   {
    "id": "oll3-oll-7",
    "name": "OLL 7",
    "group": "Lightning Shapes",
    "alg": "r U R' U R U2 r'",
    "alt": [
     "S' R U R' U R U2 R' U S",
     "L' U2 L U2 L F' L' F",
     "y2 f R U R' U' f' y2 F R' F' r U R U' r'"
    ],
    "setup": "L F2 R' F' R F' L'"
   },
   {
    "id": "oll3-oll-8",
    "name": "OLL 8",
    "group": "Lightning Shapes",
    "alg": "r' U' R U' R' U2 r",
    "alt": [
     "y2 l' U' L U' L' U2 l",
     "y2 R U2 R' U2 R' F R F'",
     "y2 R' F' r U' r' F2 R"
    ],
    "setup": "L' B2 R B R' B L"
   },
   {
    "id": "oll3-oll-9",
    "name": "OLL 9",
    "group": "Fish Shapes",
    "alg": "R U R' U' R' F R2 U R' U' F'",
    "alt": [
     "y' R U2 R' U' S' R U' R' S",
     "y2 L' U' L U' L F' L' F L' U2 L",
     "y F' U' F r U' r' U r U r'"
    ],
    "setup": "F U R U' R2 F' R U R U' R'"
   },
   {
    "id": "oll3-oll-10",
    "name": "OLL 10",
    "group": "Fish Shapes",
    "alg": "R U R' U R' F R F' R U2 R'",
    "alt": [
     "y F U F' R' F R U' R' F' R",
     "y2 L' U' L U L F' L2 U' L U F",
     "y M' R' U2 R U R' U R U M"
    ],
    "setup": "R U2 R' F R' F' R U' R U' R'"
   },
   {
    "id": "oll3-oll-11",
    "name": "OLL 11",
    "group": "Lightning Shapes",
    "alg": "r' R2 U R' U R U2 R' U M'",
    "alt": [
     "y2 r U R' U R' F R F' R U2 r'",
     "M R U R' U R U2 R' U M'",
     "S R U R' U R U2 R' U2 S'"
    ],
    "setup": "L R' L R' L R' B' R B2 R' B' R B' R' L R'"
   },
   {
    "id": "oll3-oll-12",
    "name": "OLL 12",
    "group": "Lightning Shapes",
    "alg": "M' R' U' R U' R' U2 R U' M",
    "alt": [
     "y F R U R' U' F' U F R U R' U' F'",
     "S R' U' R U' R' U2 R U2 S'",
     "y2 M L' U' L U' L' U2 L U' M'"
    ],
    "setup": "R L' R L' R L' F R' F2 R F R' F R2 L'"
   },
   {
    "id": "oll3-oll-13",
    "name": "OLL 13",
    "group": "Knight Move Shapes",
    "alg": "F U R U2 R' U' R U R' F'",
    "alt": [
     "F U R U' R2 F' R U R U' R'",
     "r U' r' U' r U r' F' U F",
     "y2 f R U R2 U' R' U R U' f'"
    ],
    "setup": "F R U' R' U R U2 R' U' F'"
   },
   {
    "id": "oll3-oll-14",
    "name": "OLL 14",
    "group": "Knight Move Shapes",
    "alg": "R' F R U R' F' R F U' F'",
    "alt": [
     "r U R' U' r' F R2 U R' U' F'",
     "l' U l U l' U' l F U' F'",
     "S R U R' U' R' F R2 U R' U' f'"
    ],
    "setup": "F U F' R' F R U' R' F' R"
   },
   {
    "id": "oll3-oll-15",
    "name": "OLL 15",
    "group": "Knight Move Shapes",
    "alg": "r' U' r R' U' R U r' U r",
    "alt": [
     "y2 l' U' l L' U' L U l' U l",
     "r' U' M' U' R U r' U r",
     "y2 R' F' R L' U' L U R' F R"
    ],
    "setup": "L' B' L U' R' U R L' B L"
   },
   {
    "id": "oll3-oll-16",
    "name": "OLL 16",
    "group": "Knight Move Shapes",
    "alg": "r U r' R U R' U' r U' r'",
    "alt": [
     "r U M U R' U' r U' r'",
     "y2 R' F R U R' U' F' R U' R' U2 R",
     "y2 l U l' L U L' U' l U' l'"
    ],
    "setup": "L F L' U R U' L R' F' L'"
   },
   {
    "id": "oll3-oll-17",
    "name": "OLL 17",
    "group": "Dot Case",
    "alg": "R U R' U R' F R F' U2 R' F R F'",
    "alt": [
     "y2 F R' F' R U S' R U' R' S",
     "y2 F R' F' R2 r' U R U' R' U' M'",
     "y' F' r U r' U' S r' F r S'"
    ],
    "setup": "F R' F' R U2 F R' F' R U' R U' R'"
   },
   {
    "id": "oll3-oll-18",
    "name": "OLL 18",
    "group": "Dot Case",
    "alg": "R U2 R2 F R F' U2 M' U R U' r'",
    "alt": [
     "y' r U R' U R U2 r2 U' R U' R' U2 r",
     "F S' R U' R' S R U2 R' U' F'",
     "y' R D r' U' r D' R' U' R2 F R F' R"
    ],
    "setup": "L F R' F' L R' L R' L R' U2 F R' F' R2 U2 R'"
   },
   {
    "id": "oll3-oll-19",
    "name": "OLL 19",
    "group": "Dot Case",
    "alg": "S' R U R' S U' R' F R F'",
    "alt": [
     "y' M U R U R' U' M' R' F R F'",
     "y' R' U2 F R U R' U' F2 U2 F R",
     "y' r' R U R U R' U' r R2 F R F'"
    ],
    "setup": "L F' L' F B F' B F' B F' R F R' F' R' B F'"
   },
   {
    "id": "oll3-oll-20",
    "name": "OLL 20",
    "group": "Dot Case",
    "alg": "r U R' U' M2 U R U' R' U' M'",
    "alt": [
     "M' U2 M U2 M' U M U2 M' U2 M",
     "S' R U R' S U' M' U R U' r'",
     "S R' U' R U R U R U' R' S'"
    ],
    "setup": "L F R' F' L R' L R' L R' U B' F D R' D' B' F B' F B' F"
   },
   {
    "id": "oll3-oll-21",
    "name": "H (OLL 21)",
    "group": "OCLL",
    "alg": "R U R' U R U' R' U R U2 R'",
    "alt": [
     "y R U2 R' U' R U R' U' R U' R'",
     "y F R U R' U' R U R' U' R U R' U' F'",
     "R' U' R U' R' U R U' R' U2 R"
    ],
    "kind": "H",
    "setup": "R U2 R' U' R U R' U' R U' R'"
   },
   {
    "id": "oll3-oll-22",
    "name": "Pi (OLL 22)",
    "group": "OCLL",
    "alg": "R U2 R2 U' R2 U' R2 U2 R",
    "alt": [
     "f R U R' U' S' R U R' U' F'",
     "R' U2 R2 U R2 U R2 U2 R'",
     "f R U R' U' f' F R U R' U' F'"
    ],
    "kind": "Pi",
    "setup": "R' U2 R2 U R2 U R2 U2 R'"
   },
   {
    "id": "oll3-oll-23",
    "name": "U (OLL 23)",
    "group": "OCLL",
    "alg": "R2 D R' U2 R D' R' U2 R'",
    "alt": [
     "y2 R2 D' R U2 R' D R U2 R",
     "R U R' U R U2 R2 U' R U' R' U2 R",
     "y R U R' U' R U' R' U2 R U' R' U2 R U R'"
    ],
    "kind": "U",
    "setup": "R U2 R D R' U2 R D' R2"
   },
   {
    "id": "oll3-oll-24",
    "name": "T (OLL 24)",
    "group": "OCLL",
    "alg": "r U R' U' r' F R F'",
    "alt": [
     "y2 R' F' r U R U' r' F",
     "y R U R D R' U' R D' R2",
     "y' x' R U R' D R U' R' D' x"
    ],
    "kind": "T",
    "setup": "B2 D B' U B D' B' U' B'"
   },
   {
    "id": "oll3-oll-25",
    "name": "L (OLL 25)",
    "group": "OCLL",
    "alg": "R U2 R D R' U2 R D' R2",
    "alt": [
     "y F' r U R' U' r' F R",
     "F R' F' r U R U' r'",
     "x R' U R D' R' U' R D x'"
    ],
    "kind": "L",
    "setup": "R2 D R' U2 R D' R' U2 R'"
   },
   {
    "id": "oll3-oll-26",
    "name": "Antisune (OLL 26)",
    "group": "OCLL",
    "alg": "R U2 R' U' R U' R'",
    "alt": [
     "y' R' U' R U' R' U2 R",
     "y L' U' L U' L' U2 L",
     "y L' U R U' L U R'"
    ],
    "kind": "Antisune",
    "setup": "R U R' U R U2 R'"
   },
   {
    "id": "oll3-oll-27",
    "name": "Sune (OLL 27)",
    "group": "OCLL",
    "alg": "R U R' U R U2 R'",
    "alt": [
     "y' R' U2 R U R' U R",
     "y L' U2 L U L' U L",
     "y2 L U L' U L U2 L'"
    ],
    "kind": "Sune",
    "setup": "R U2 R' U' R U' R'"
   },
   {
    "id": "oll3-oll-28",
    "name": "OLL 28",
    "group": "All Corners Oriented",
    "alg": "r U R' U' M U R U' R'",
    "alt": [
     "r U R' U' r' R U R U' R'",
     "R' F R S R' F' R S'",
     "y2 M' U M U2 M' U M"
    ],
    "setup": "R U R' U' R' L F R F' L'"
   },
   {
    "id": "oll3-oll-29",
    "name": "OLL 29",
    "group": "Awkward Shapes",
    "alg": "r2 D' r U r' D r2 U' r' U' r",
    "alt": [
     "y R U R' U' R U' R' F' U' F R U R'",
     "y S' R U R' U' R' F R F' U S",
     "M U R U R' U' R' F R F' M'"
    ],
    "setup": "L' B L U L2 U' L B' L' U L2"
   },
   {
    "id": "oll3-oll-30",
    "name": "OLL 30",
    "group": "Awkward Shapes",
    "alg": "F U R U2 R' U' R U2 R' U' F'",
    "alt": [
     "y r' D' r U' r' D r2 U' r' U r U r'",
     "F R' F R2 U' R' U' R U R' F2",
     "y' S' R' U' R f R' U R U' F'"
    ],
    "setup": "F U R U2 R' U R U2 R' U' F'"
   },
   {
    "id": "oll3-oll-31",
    "name": "OLL 31",
    "group": "P Shapes",
    "alg": "R' U' F U R U' R' F' R",
    "alt": [
     "y S R U R' U' f' U' F",
     "y2 S' L' U' L U L F' L' f",
     "y' F R' F' R U R U R' U' R U' R'"
    ],
    "setup": "R' U L F U F' U' L' R"
   },
   {
    "id": "oll3-oll-32",
    "name": "OLL 32",
    "group": "P Shapes",
    "alg": "S R U R' U' R' F R f'",
    "alt": [
     "y2 L U F' U' L' U L F L'",
     "R U B' U' R' U R B R'",
     "y' R' F R F' U' r U' r' U r U r'"
    ],
    "setup": "B U' F' U L U L' U' B' F"
   },
   {
    "id": "oll3-oll-33",
    "name": "OLL 33",
    "group": "T Shapes",
    "alg": "R U R' U' R' F R F'",
    "alt": [
     "y2 L' U' L U L F' L' F",
     "y2 r' F' r U r U' r' F",
     "R U R' F' U' F R U' R'"
    ],
    "setup": "R U R' F' U F R U' R'"
   },
   {
    "id": "oll3-oll-34",
    "name": "OLL 34",
    "group": "C Shapes",
    "alg": "f R f' U' r' U' R U M'",
    "alt": [
     "y R U R2 U' R' F R U R U' F'",
     "y' F R U R' U' R' F' r U R U' r'",
     "y R U R' U' B' R' F R F' B"
    ],
    "setup": "R U B' U' B' R' B U B2 U' B'"
   },
   {
    "id": "oll3-oll-35",
    "name": "OLL 35",
    "group": "Fish Shapes",
    "alg": "R U2 R2 F R F' R U2 R'",
    "alt": [
     "f R U R' U' f' R U R' U R U2 R'",
     "R U2 R' d' R' F R U' R' F' R",
     "y L' U2 L2 F' L' F L' U2 L"
    ],
    "setup": "F' U2 F R' F R F2 U2 F"
   },
   {
    "id": "oll3-oll-36",
    "name": "OLL 36",
    "group": "W Shapes",
    "alg": "R U R2 F' U' F U R2 U2 R'",
    "alt": [
     "y L' U' L U' L' U L U L F' L' F",
     "y R U R' F' R U R' U' R' F R U' R' F R F'",
     "y' R U R' U' F' U2 F U R U R'"
    ],
    "setup": "R U2 R2 U' F' U F R2 U' R'"
   },
   {
    "id": "oll3-oll-37",
    "name": "OLL 37",
    "group": "Fish Shapes",
    "alg": "F R' F' R U R U' R'",
    "alt": [
     "F R U' R' U' R U R' F'",
     "y F' r U r' U' r' F r",
     "R F R2 F' R U R2 U' R2"
    ],
    "setup": "R2 U R2 U' R' F R2 F' R'"
   },
   {
    "id": "oll3-oll-38",
    "name": "OLL 38",
    "group": "W Shapes",
    "alg": "R U R' U R U' R' U' R' F R F'",
    "alt": [
     "y F R U' R' S U' R U R' f'",
     "r U R' U' r' F R U R U' R' F'",
     "y2 L U L' U L U' L' U' L' B L B'"
    ],
    "setup": "F R' F' R U R U R' U' R U' R'"
   },
   {
    "id": "oll3-oll-39",
    "name": "OLL 39",
    "group": "Lightning Shapes",
    "alg": "f' r U r' U' r' F r S",
    "alt": [
     "R U R' F' U' F U R U2 R'",
     "y2 L F' L' U' L U F U' L'",
     "f' L F L' U' L' U L S"
    ],
    "setup": "B' F U' R' U R U F' U' B"
   },
   {
    "id": "oll3-oll-40",
    "name": "OLL 40",
    "group": "Lightning Shapes",
    "alg": "R' F R U R' U' F' U R",
    "alt": [
     "y2 f R' F' R U R U' R' S'",
     "y' R r D r' U r D' r' U' R'",
     "y2 L' U' L F U F' U' L' U2 L"
    ],
    "setup": "R' U2 R U B U' B' R' U R"
   },
   {
    "id": "oll3-oll-41",
    "name": "OLL 41",
    "group": "Awkward Shapes",
    "alg": "R U R' U R U2 R' F R U R' U' F'",
    "alt": [
     "F U R2 D R' U' R D' R2 F'",
     "y S U' R' F' U' F U R S'",
     "y2 M U' F' L' U' L U F M'"
    ],
    "setup": "F U R U' R' F' R U2 R' U' R U' R'"
   },
   {
    "id": "oll3-oll-42",
    "name": "OLL 42",
    "group": "Awkward Shapes",
    "alg": "R' U' R U' R' U2 R F R U R' U' F'",
    "alt": [
     "y F S' R U R' U' F' U S",
     "y R' F R F' R' F R F' R U R' U' R U R'",
     "y R' U' F2 u' R U R' D R2 B"
    ],
    "setup": "F U R U' R' F' R' U2 R U R' U R"
   },
   {
    "id": "oll3-oll-43",
    "name": "OLL 43",
    "group": "P Shapes",
    "alg": "R' U' F' U F R",
    "alt": [
     "y F' U' L' U L F",
     "y' f' L' U' L U f",
     "y' B' U' R' U R B"
    ],
    "setup": "R' F' U' F U R"
   },
   {
    "id": "oll3-oll-44",
    "name": "OLL 44",
    "group": "P Shapes",
    "alg": "f R U R' U' f'",
    "alt": [
     "y2 F U R U' R' F'",
     "y R U B U' B' R'",
     "y' L U F U' F' L'"
    ],
    "setup": "B L U L' U' B'"
   },
   {
    "id": "oll3-oll-45",
    "name": "OLL 45",
    "group": "T Shapes",
    "alg": "F R U R' U' F'",
    "alt": [
     "y R' F' U' F U R",
     "y2 f U R U' R' f'",
     "y2 F' L' U' L U F"
    ],
    "setup": "F U R U' R' F'"
   },
   {
    "id": "oll3-oll-46",
    "name": "OLL 46",
    "group": "C Shapes",
    "alg": "R' U' R' F R F' U R",
    "alt": [
     "R' F' U' F R U' R' U2 R",
     "y F R U R' U' F' U' R U R' U R U2 R'",
     "l' U2 L2 F' L' F U L' U l"
    ],
    "setup": "R' U2 R U R' F' U F R"
   },
   {
    "id": "oll3-oll-47",
    "name": "OLL 47",
    "group": "L Shapes",
    "alg": "F R' F' R U2 R U' R' U R U2 R'",
    "alt": [
     "y F' L' U' L U L' U' L U F",
     "y R' U' R' F R F' R' F R F' U R",
     "R' F' U' F U F' U' F U R"
    ],
    "setup": "R U2 R' U' R U R' U2 R' F R F'"
   },
   {
    "id": "oll3-oll-48",
    "name": "OLL 48",
    "group": "L Shapes",
    "alg": "F R U R' U' R U R' U' F'",
    "alt": [
     "y2 f U R U' R' U R U' R' f'",
     "F l F l' U' l F l' U' F'",
     "R U2 R' U' R U R' U2 R' F R F'"
    ],
    "setup": "F U R U' R' U R U' R' F'"
   },
   {
    "id": "oll3-oll-49",
    "name": "OLL 49",
    "group": "L Shapes",
    "alg": "r U' r2 U r2 U r2 U' r",
    "alt": [
     "y2 l U' l2 U l2 U l2 U' l",
     "y2 R B' R2 F R2 B R2 F' R",
     "R' F R' F' R2 U2 B' R B R'"
    ],
    "setup": "L' B L2 F' L2 B' L2 F L'"
   },
   {
    "id": "oll3-oll-50",
    "name": "OLL 50",
    "group": "L Shapes",
    "alg": "r' U r2 U' r2 U' r2 U r'",
    "alt": [
     "y2 R' F R2 B' R2 F' R2 B R'",
     "y' R U2 R' U' R U' R' F R U R' U' F'",
     "y2 l' U l2 U' l2 U' l2 U l'"
    ],
    "setup": "L F' L2 B L2 F L2 B' L"
   },
   {
    "id": "oll3-oll-51",
    "name": "OLL 51",
    "group": "Line Shapes",
    "alg": "F U R U' R' U R U' R' F'",
    "alt": [
     "y2 f R U R' U' R U R' U' f'",
     "y R' U' R' F R F' R U' R' U2 R",
     "y' r' F' U' F U F' U' F U r"
    ],
    "setup": "F R U R' U' R U R' U' F'"
   },
   {
    "id": "oll3-oll-52",
    "name": "OLL 52",
    "group": "Line Shapes",
    "alg": "R' F' U' F U' R U R' U R",
    "alt": [
     "y2 R U R' U R U' B U' B' R'",
     "y2 R U R' U R d' R U' R' F'",
     "y2 R U R' U R U' y R U' R' F'"
    ],
    "setup": "L F U F' U L' U' L U' L'"
   },
   {
    "id": "oll3-oll-53",
    "name": "OLL 53",
    "group": "L Shapes",
    "alg": "r' U' R U' R' U R U' R' U2 r",
    "alt": [
     "y r' U2 R U R' U' R U R' U r",
     "y2 l' U' L U' L' U L U' L' U2 l",
     "y' l' U2 L U L' U' L U L' U l"
    ],
    "setup": "L' B2 R B R' B' R B R' B L"
   },
   {
    "id": "oll3-oll-54",
    "name": "OLL 54",
    "group": "L Shapes",
    "alg": "r U R' U R U' R' U R U2 r'",
    "alt": [
     "y' r U2 R' U' R U R' U' R U' r'",
     "y' r U r' R U R' U' R U R' U' r U' r'",
     "y2 l U L' U L U' L' U L U2 l'"
    ],
    "setup": "L F2 R' F' R F R' F' R F' L'"
   },
   {
    "id": "oll3-oll-55",
    "name": "OLL 55",
    "group": "Line Shapes",
    "alg": "R' F U R U' R2 F' R2 U R' U' R",
    "alt": [
     "R' F R U R U' R2 F' R2 U' R' U R U R'",
     "y R U2 R2 U' R U' R' U2 F R F'",
     "y r U2 R2 F R F' U2 r' F R F'"
    ],
    "setup": "R' U R U' R2 F R2 U R' U' F' R"
   },
   {
    "id": "oll3-oll-56",
    "name": "OLL 56",
    "group": "Line Shapes",
    "alg": "r U r' U R U' R' U R U' R' r U' r'",
    "alt": [
     "r U r' U R U' R' M' U R U2 r'",
     "F R U R' U' R F' r U R' U' r'",
     "r' U' r U' R' U R U' R' U R r' U r"
    ],
    "setup": "L F L' R U R' U' R U R' U' L F' L'"
   },
   {
    "id": "oll3-oll-57",
    "name": "OLL 57",
    "group": "All Corners Oriented",
    "alg": "R U R' U' M' U R U' r'",
    "alt": [
     "y R U' R' S' R U R' S",
     "y R U R' S' R U' R' S",
     "R U R' U' R' r U R U' r'"
    ],
    "setup": "L' R D B' D' L' R L' R L' R B U B'"
   }
  ]
 },
 {
  "id": "pll",
  "size": 3,
  "pic": "top",
  "short": "PLL",
  "name": "Last layer (PLL)",
  "titles": {
   "EPLL": "Edges only",
   "Adj Swap": "Two neighbour corners swap",
   "Opp Swap": "Two opposite corners swap"
  },
  "source": "https://www.speedcubedb.com/a/3x3/PLL (top-voted, taken 2026-12-24)",
  "cases": [
   {
    "id": "pll-aa",
    "name": "Aa",
    "group": "Adj Swap",
    "alg": "x R' U R' D2 R U' R' D2 R2 x'",
    "alt": [
     "y' x L2 D2 L' U' L D2 L' U L'",
     "l' U R' D2 R U' R' D2 R2 x'",
     "y x' R2 D2 R' U' R D2 R' U R' x"
    ],
    "setup": "B L' B R2 B' L B R2 B2"
   },
   {
    "id": "pll-ab",
    "name": "Ab",
    "group": "Adj Swap",
    "alg": "x R2 D2 R U R' D2 R U' R x'",
    "alt": [
     "y' x L U' L D2 L' U L D2 L2",
     "y x' R U' R D2 R' U R D2 R2 x",
     "R' B' R U' R D R' U R D' R2 B R"
    ],
    "setup": "B2 R2 B' L' B R2 B' L B'"
   },
   {
    "id": "pll-e",
    "name": "E",
    "group": "Opp Swap",
    "alg": "x' R U' R' D R U R' D' R U R' D R U' R' D' x",
    "alt": [
     "R' U' R' D' R U' R' D R U R' D' R U R' D R2",
     "y R2 U F' R' U R U' R' U R U' R' U R U' F U' R2",
     "x' L' U L D' L' U' L D L' U' L D' L' U L D"
    ],
    "setup": "R2 D' R U' R' D R U' R' D' R U R' D R U R"
   },
   {
    "id": "pll-f",
    "name": "F",
    "group": "Adj Swap",
    "alg": "R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R",
    "alt": [
     "R' F R f' R' F R2 U R' U' R' F' R2 U R' S",
     "y' R' U R U' R2 F' U' F U R F R' F' R2",
     "R2 F R F' R' U' F' U F R2 U R' U' R"
    ],
    "setup": "B' F D R' D2 F D R D R' D2 F' D B R' F' R"
   },
   {
    "id": "pll-ga",
    "name": "Ga",
    "group": "Adj Swap",
    "alg": "R2 U R' U R' U' R U' R2 D U' R' U R D'",
    "alt": [
     "y R U R' F' R U R' U' R' F R U' R' F R2 U' R' U' R U R' F'",
     "R2 u R' U R' U' R u' R2 F' U F",
     "L2 F2 L' U2 L' U2 L F' L' U' L U L F' L2"
    ],
    "setup": "R B U' B' U B U B2 R' B U B' R' B U B U' B' R B U' B'"
   },
   {
    "id": "pll-gb",
    "name": "Gb",
    "group": "Adj Swap",
    "alg": "D R' U' R U D' R2 U R' U R U' R U' R2",
    "alt": [
     "R' U' R U D' R2 U R' U R U' R U' R2 D",
     "y F' U' F R2 u R' U R U' R u' R2",
     "R' d' F R2 u R' U R U' R u' R2"
    ],
    "setup": "D' R2 U R' U R' U' R U' R2 D U' R' U R"
   },
   {
    "id": "pll-gc",
    "name": "Gc",
    "group": "Adj Swap",
    "alg": "R2 U' R U' R U R' U R2 D' U R U' R' D",
    "alt": [
     "y2 R2 F2 R U2 R U2 R' F R U R' U' R' F R2",
     "D R2 U' R U' R U R' U R2 D' U R U' R'",
     "R2 u' R U' R U R' u R2 f R' f'"
    ],
    "setup": "L2 B' L U L U' L' B' L U2 L' U2 L' B2 L2"
   },
   {
    "id": "pll-gd",
    "name": "Gd",
    "group": "Adj Swap",
    "alg": "R U R' U' D R2 U' R U' R' U R' U R2 D'",
    "alt": [
     "D' R U R' U' D R2 U' R U' R' U R' U R2",
     "R U R' y' R2 u' R U' R' U R' u R2",
     "y R2 F' R U R U' R' F' R U2 R' U2 R' F2 R2"
    ],
    "setup": "R2 U' R U' R U R' U R2 D' U R U' R' D"
   },
   {
    "id": "pll-h",
    "name": "H",
    "group": "EPLL",
    "alg": "M2 U M2 U2 M2 U M2",
    "alt": [
     "M2 U' M2 U2 M2 U' M2",
     "R2 S2 R2 U' R2 S2 R2",
     "M2 U2 M2 U M2 U2 M2"
    ],
    "setup": "L R' L R' D L R' L R' U2 L R' L R' D L R' L R'"
   },
   {
    "id": "pll-ja",
    "name": "Ja",
    "group": "Adj Swap",
    "alg": "x R2 F R F' R U2 r' U r U2 x'",
    "alt": [
     "y2 L' U' L F L' U' L U L F' L2 U L",
     "y' R' U L' U2 R U' R' U2 R L",
     "y2 R U' L' U R' U2 L U' L' U2 L"
    ],
    "setup": "R' U' R2 B R' U' R' U R B' R' U R"
   },
   {
    "id": "pll-jb",
    "name": "Jb",
    "group": "Adj Swap",
    "alg": "R U R' F' R U R' U' R' F R2 U' R'",
    "alt": [
     "R U2 R' U' R U2 L' U R' U' L",
     "r' F R F' r U2 R' U R U2 R'",
     "L' U R U' L U2 R' U R U2 R'"
    ],
    "setup": "L' U R U' L U2 R' U R U2 R'"
   },
   {
    "id": "pll-na",
    "name": "Na",
    "group": "Opp Swap",
    "alg": "R U R' U R U R' F' R U R' U' R' F R2 U' R' U2 R U' R'",
    "alt": [
     "F' R U R' U' R' F R2 F U' R' U' R U F' R'",
     "R F U' R' U R U F' R2 F' R U R U' R' F",
     "r' D r U2 r' D r U2 r' D r U2 r' D r U2 r' D r"
    ],
    "setup": "R F U' R' U R U F' R2 F' R U R U' R' F"
   },
   {
    "id": "pll-nb",
    "name": "Nb",
    "group": "Opp Swap",
    "alg": "R' U R U' R' F' U' F R U R' F R' F' R U' R",
    "alt": [
     "r' D' F r U' r' F' D r2 U r' U' r' F r F'",
     "R' U L' U2 R U' L R' U L' U2 R U' L",
     "R' U R U' R' F' U' F R U R' U' R U' f R f'"
    ],
    "setup": "F L' U' L U L F' L2 F' U L U L' U' F L"
   },
   {
    "id": "pll-ra",
    "name": "Ra",
    "group": "Adj Swap",
    "alg": "R U' R' U' R U R D R' U' R D' R' U2 R'",
    "alt": [
     "R U R' F' R U2 R' U2 R' F R U R U2 R'",
     "y' L U2 L' U2 L F' L' U' L U L F L2",
     "R U' R' U' R U R' U R' D' R U' R' D R2 U R'"
    ],
    "setup": "R U2 R' U' R' F' R U2 R U2 R' F R U' R'"
   },
   {
    "id": "pll-rb",
    "name": "Rb",
    "group": "Adj Swap",
    "alg": "R' U2 R U2 R' F R U R' U' R' F' R2",
    "alt": [
     "y R2 F R U R U' R' F' R U2 R' U2 R",
     "R' U2 R' D' R U' R' D R U R U' R' U' R",
     "y R' U R U R' U' R' D' R U R' D R U2 R"
    ],
    "setup": "B' U2 B U2 B' R B U B' U' B' R' B2"
   },
   {
    "id": "pll-t",
    "name": "T",
    "group": "Adj Swap",
    "alg": "R U R' U' R' F R2 U' R' U' R U R' F'",
    "alt": [
     "l b d' L' U' F U2 L' U' L' U L U' f' S M r u E U' R'",
     "R U R' U' R' F R2 U' R' U F' L' U L",
     "R2 u R2 u' R2 F2 u' F2 u F2"
    ],
    "setup": "D R L R' L' D' B' F B R U' R' U R U R2 F' R U R U' R'"
   },
   {
    "id": "pll-ua",
    "name": "Ua",
    "group": "EPLL",
    "alg": "M2 U M U2 M' U M2",
    "alt": [
     "y2 R U R' U R' U' R2 U' R' U R' U R",
     "y' R2 U' S' U2 S U' R2",
     "R U' R U R U R U' R' U' R2"
    ],
    "setup": "L' U' L U' L U L2 U L U' L U' L'"
   },
   {
    "id": "pll-ub",
    "name": "Ub",
    "group": "EPLL",
    "alg": "M2 U' M U2 M' U' M2",
    "alt": [
     "y2 R' U R' U' R' U' R' U R U R2",
     "R2' U R U R' U' R3 U' R' U R'",
     "R2 U R U R' U' R' U' R' U R'"
    ],
    "setup": "L2 U' L' U' L U L U L U' L"
   },
   {
    "id": "pll-v",
    "name": "V",
    "group": "Opp Swap",
    "alg": "R' U R' U' R D' R' D R' U D' R2 U' R2 D R2",
    "alt": [
     "R' U R U' R' f' U' R U2 R' U' R U' R' f R",
     "R' U R' U' y R' F' R2 U' R' U R' F R F",
     "y R U' R U R' D R D' R U' D R2 U R2 D' R2"
    ],
    "setup": "R' B' D R D' R D R2 D' R B R U R' U' R"
   },
   {
    "id": "pll-y",
    "name": "Y",
    "group": "Opp Swap",
    "alg": "F R U' R' U' R U R' F' R U R' U' R' F R F'",
    "alt": [
     "F R' F R2 U' R' U' R U R' F' R U R' U' F'",
     "R2 U' R2 U' R2 U F U F' R2 F U' F'",
     "F R' F' R U R U' R2 U' R U R f' U' f"
    ],
    "setup": "F U R U' R' F R U' R' U R U R2 F' R F'"
   },
   {
    "id": "pll-z",
    "name": "Z",
    "group": "EPLL",
    "alg": "M' U' M2 U' M2 U' M' U2 M2",
    "alt": [
     "M2 U M2 U M' U2 M2 U2 M'",
     "y M' U M2 U M2 U M' U2 M2",
     "y M2 U' M2 U' M' U2 M2 U2 M'"
    ],
    "setup": "L R' L R' L R' B2 L R' L R' F2 L R' L R' L R' U' L R' L R' D' L R' L R'"
   }
  ]
 },
 {
  "id": "cmll",
  "size": 3,
  "pic": "top",
  "mask": "roux",
  "short": "CMLL",
  "name": "Top corners (CMLL)",
  "titles": {
   "Solved": "Top already done"
  },
  "source": "https://www.speedcubedb.com/a/3x3/CMLL (top-voted, taken 2026-12-24)",
  "cases": [
   {
    "id": "cmll-o-adjacent",
    "name": "O Adjacent",
    "group": "Solved",
    "alg": "R U R' F' R U R' U' R' F R2 U' R'",
    "alt": [
     "R U R' U' R' F R2 U' R' U' R U R' F'",
     "r U R' F' R U R' U' R' F R2 U' r'",
     "R U2 R' U' R U2 r' F R' F' r"
    ],
    "setup": "L' U R U' L U2 R' U R U2 R'"
   },
   {
    "id": "cmll-o-diagonal",
    "name": "O Diagonal",
    "group": "Solved",
    "alg": "F R U' R' U' R U R' F' R U R' U' R' F R F'",
    "alt": [
     "R U' R2 F R F' R U' B U2 B' R'",
     "F R' F R2 U' R' U' R U R' F' R U R' U' F'",
     "r2 D' r U' r' D r2 F' r' U r F"
    ],
    "setup": "F U R U' R' F R U' R' U R U R2 F' R F'"
   },
   {
    "id": "cmll-h-columns",
    "name": "H Columns",
    "group": "H",
    "alg": "U R U R' U R U' R' U R U2 R'",
    "alt": [
     "R U2 R' U' R U R' U' R U' R'",
     "r U' r' U' r U r' U r U r'",
     "r U' r' U' r U' r' U r U r'"
    ],
    "setup": "R U2 R' U' R U R' U' R U' R' U'"
   },
   {
    "id": "cmll-h-rows",
    "name": "H Rows",
    "group": "H",
    "alg": "F R U R' U' R U R' U' R U R' U' F'",
    "alt": [
     "F U R U' R' U R U' R' U R U' R' F'",
     "F U' R2 D R' U2 R D' R2 U F'",
     "F R U r' U' R U R' U' R U R' M' U' F'"
    ],
    "setup": "F R U R' U' R U R' U' R U R' U' F'"
   },
   {
    "id": "cmll-h-column",
    "name": "H Column",
    "group": "H",
    "alg": "R' F2 D R2 U R2 D' F2 R",
    "alt": [
     "U R U2 R2 F R F' U2 R' F R F'",
     "U' F R U R' U' R U' R' U R U R' F'",
     "U F R U R' U' F' R U R' U' R' F R F'"
    ],
    "setup": "R' F2 D R2 U' R2 D' F2 R"
   },
   {
    "id": "cmll-h-row",
    "name": "H Row",
    "group": "H",
    "alg": "U2 r U' r2 D' r U' r' D r2 U r'",
    "alt": [
     "U' R U R' U R U r' F R' F' r",
     "U' R U R' U R U L' U R' U' L",
     "U2 R U' R2 D' r U' r' D R2 U R'"
    ],
    "setup": "L F' L2 F' L U L' F L2 F L' U2"
   },
   {
    "id": "cmll-pi-right-bar",
    "name": "Pi Right Bar",
    "group": "Pi",
    "alg": "F R U R' U' R U R' U' F'",
    "alt": [
     "r' U r2 U' r2 U' r2 U r'",
     "U2 F U R U' R' U R U' R' F'",
     "R U2 R2 U' R2 U' R2 U2 R"
    ],
    "setup": "F U R U' R' U R U' R' F'"
   },
   {
    "id": "cmll-pi-down-slash",
    "name": "Pi Down Slash",
    "group": "Pi",
    "alg": "U F R' F' R U2 R U' R' U R U2 R'",
    "alt": [
     "U F U R U' R2 F' R U2 R U2 R'",
     "U M F R' F' r U2 R U' R' U R U2 R'",
     "R' U2 R U R' U' R U2 R f' U' f"
    ],
    "setup": "B' R B R' U2 R' U R U' R' U2 R"
   },
   {
    "id": "cmll-pi-x",
    "name": "Pi X",
    "group": "Pi",
    "alg": "R' F2 D R2 U' R2 D' F2 R",
    "alt": [
     "U' R' F R U F U' R U R' U' F'",
     "r' F2 D R2 U' R2 D' F2 r",
     "U' F R U' R' U' R U R' U R U' R' F'"
    ],
    "setup": "R' F2 D R2 U R2 D' F2 R"
   },
   {
    "id": "cmll-pi-up-slash",
    "name": "Pi Up Slash",
    "group": "Pi",
    "alg": "R U2 R' U' R U R' U2 R' F R F'",
    "alt": [
     "R U2 R' U2 R' F R2 U R' U' F'",
     "R U2 R' U' R U R' U2 r' F R F' M'",
     "R U R' U' R' F R2 U R' U' R U R' U' F'"
    ],
    "setup": "F R' F' R U2 R U' R' U R U2 R'"
   },
   {
    "id": "cmll-pi-columns",
    "name": "Pi Columns",
    "group": "Pi",
    "alg": "U' r U' r2 D' r U r' D r2 U r'",
    "alt": [
     "U2 R' F R F' r U' r' U' R U' R'",
     "U2 R' F R F' r U' R' U' R U' r'",
     "U2 L' U R U' L U' R' U' R U' R'"
    ],
    "setup": "L F' L2 F' L U' L' F L2 F L' U"
   },
   {
    "id": "cmll-pi-left-bar",
    "name": "Pi Left Bar",
    "group": "Pi",
    "alg": "U' R' U' R' F R F' R U' R' U2 R",
    "alt": [
     "R' F' U' F U' R U R' U R",
     "U2 R U R' U R U' B U' B' R'",
     "U' r U R' U R' F R F' R U' R' U R U2 r'"
    ],
    "setup": "R' U2 R U R' F R' F' R U R U"
   },
   {
    "id": "cmll-u-up-slash",
    "name": "U Up Slash",
    "group": "U",
    "alg": "U2 R2 D R' U2 R D' R' U2 R'",
    "alt": [
     "U2 R r D r' U2 r D' r' U2 R'",
     "F R' F' U2 R U R U' R' U R' U R",
     "L2 D L' U2 L D' L' U2 L'"
    ],
    "setup": "L U2 L D L' U2 L D' L2"
   },
   {
    "id": "cmll-u-down-slash",
    "name": "U Down Slash",
    "group": "U",
    "alg": "R2 D' R U2 R' D R U2 R",
    "alt": [
     "R' F R U R' F R U F U2 F'",
     "U2 L2 D' L U2 L' D L U2 L",
     "l' U l U l' U l U F U2 F'"
    ],
    "setup": "L' U2 L' D' L U2 L' D L2 U2"
   },
   {
    "id": "cmll-u-bottom-row",
    "name": "U Bottom Row",
    "group": "U",
    "alg": "R' U' R U' R' U2 R2 U R' U R U2 R'",
    "alt": [
     "U' R2 F2 r U r' F R2 U2 r' U' r",
     "R2 F U' F U F2 R2 U' R' F R",
     "U2 R U R' U R U2 R2 U' R U' R' U2 R"
    ],
    "setup": "R U2 R' U' R U' R2 U2 R U R' U R"
   },
   {
    "id": "cmll-u-rows",
    "name": "U Rows",
    "group": "U",
    "alg": "U' F R2 D R' U R D' R2 U' F'",
    "alt": [
     "F U R2 D R' U' R D' R2 F'",
     "U' R' U' R F R2 D' R U R' D R2 U' F'",
     "R' F R U' R' U' R U R' F' R U R' U' R' F R F' R"
    ],
    "setup": "F U R2 D R' U' R D' R2 F' U"
   },
   {
    "id": "cmll-u-x",
    "name": "U X",
    "group": "U",
    "alg": "U2 r U' r' U r' D' r U' r' D r",
    "alt": [
     "F R U' R' U R U R' U R U' R' F'",
     "r' U r' D' r U r' D r U' r",
     "U' R' D R U' R U' R' U R' D' R"
    ],
    "setup": "L' F' L U L' F L U' L F L' U2"
   },
   {
    "id": "cmll-u-upper-row",
    "name": "U Upper Row",
    "group": "U",
    "alg": "U' F R U R' U' F'",
    "alt": [
     "U F U R U' R' F'",
     "U' F U' R' U R U F' R' U2 R",
     "R' F' U' F U R"
    ],
    "setup": "F U R U' R' F' U"
   },
   {
    "id": "cmll-t-left-bar",
    "name": "T Left Bar",
    "group": "T",
    "alg": "U' R U R' U' R' F R F'",
    "alt": [
     "U' r U R' U' r' F R F'",
     "y' R U R' U' R' F R F'",
     "U L U L' U' L' f U f'"
    ],
    "setup": "L F' L' F U F U' F'"
   },
   {
    "id": "cmll-t-right-bar",
    "name": "T Right Bar",
    "group": "T",
    "alg": "U L' U' L U L F' L' F",
    "alt": [
     "U r' F' r U r U' r' F",
     "U' F R U' R' U R U R' F'",
     "U2 R' U' R' D' R U R' D R2"
    ],
    "setup": "F' L F L' U' L' U L U'"
   },
   {
    "id": "cmll-t-rows",
    "name": "T Rows",
    "group": "T",
    "alg": "R U2 R' U' R U' R2 U2 R U R' U R",
    "alt": [
     "F R' F R2 U' R' U' R U R' F2",
     "r' U r U2 R2 F' r U' r' F2 R2",
     "U' R U R' U R U2 R2 F' r U' r' F2 R"
    ],
    "setup": "R' U' R U' R' U2 R2 U R' U R U2 R'"
   },
   {
    "id": "cmll-t-bottom-row",
    "name": "T Bottom Row",
    "group": "T",
    "alg": "r' U r U2 R2 F R F' R",
    "alt": [
     "R U R2 F R F' U r U r'",
     "U2 r U' r' U' F R' F' R2 U' R'"
    ],
    "setup": "R' F R' F' R2 U2 L' B' L"
   },
   {
    "id": "cmll-t-top-row",
    "name": "T Top Row",
    "group": "T",
    "alg": "r' D' r U r' D r U' r U r'",
    "alt": [
     "U R' D R U' R U R' U R' D' R",
     "U2 F R U R' U' R U' R' U' R U R' F'",
     "R F R' U' R F' R' U R' F' R"
    ],
    "setup": "L F' L' U L' F' L U' L' F L"
   },
   {
    "id": "cmll-t-columns",
    "name": "T Columns",
    "group": "T",
    "alg": "U2 r U' r2 D' r U2 r' D r2 U r'",
    "alt": [
     "U2 r2 D' r U r' D r2 U' r' U' r",
     "R' U R2 D r' U2 r D' R2 U' R",
     "U2 R' F R2 F R' U2 R F' R2 F' R"
    ],
    "setup": "L F' L2 F' L U2 L' F L2 F L' U2"
   },
   {
    "id": "cmll-sune-left-bar",
    "name": "Sune Left Bar",
    "group": "Sune",
    "alg": "U R U R' U R U2 R'",
    "alt": [
     "R' U2 R U R' U R",
     "U r U R' U R U2 r'",
     "U' L U L' U L U2 L'"
    ],
    "setup": "L U2 L' U' L U' L' U"
   },
   {
    "id": "cmll-sune-x",
    "name": "Sune X",
    "group": "Sune",
    "alg": "U L' U2 L U2 r U' r' F",
    "alt": [
     "U r' F2 r U2 r U' r' F",
     "U L' U2 L U2 L F' L' F",
     "U R' F2 R U2 R U' r' F M'"
    ],
    "setup": "F' L F L' U2 L' U2 L U'"
   },
   {
    "id": "cmll-sune-up-slash",
    "name": "Sune Up Slash",
    "group": "Sune",
    "alg": "U F R' F' R U2 R U2 R'",
    "alt": [
     "U M F R' F' r U2 R U2 R'",
     "U F U R U' R2 F' R U R U' R'"
    ],
    "setup": "R U2 R' U2 R' F R F' U'"
   },
   {
    "id": "cmll-sune-columns",
    "name": "Sune Columns",
    "group": "Sune",
    "alg": "U R U R' U' R' F R F' R U R' U R U2 R'",
    "alt": [
     "R U R' U R U' R D R' U' R D' R2",
     "U2 r' F' r2 U R' F' r' F R2 U' R'",
     "F R' U2 R F' R' F U2 F' R"
    ],
    "setup": "R U2 R' U' R U' R' F R' F' R U R U' R' U'"
   },
   {
    "id": "cmll-sune-right-bar",
    "name": "Sune Right Bar",
    "group": "Sune",
    "alg": "U' R U R' U R' F R F' R U2 R'",
    "alt": [
     "U' R U R' U r' F R F' r U2 R'",
     "U' R U R' F' R U R' U R U2 R' F R U' R'",
     "U L U L' U z' U' L D L' U z U2 L'"
    ],
    "setup": "R U2 R' F R' F' R U' R U' R' U"
   },
   {
    "id": "cmll-sune-down-slash",
    "name": "Sune Down Slash",
    "group": "Sune",
    "alg": "U r U' r' F R' F' R",
    "alt": [
     "U R U' r' F R' F' r",
     "U R U' L' U R' U' L",
     "U' L U' R' U L' U' R"
    ],
    "setup": "R' F R F' L F L' U'"
   },
   {
    "id": "cmll-anti-sune-right-bar",
    "name": "Anti Sune Right Bar",
    "group": "Anti Sune",
    "alg": "U R' U' R U' R' U2 R",
    "alt": [
     "U2 R U2 R' U' R U' R'",
     "U' L' U' L U' L' U2 L",
     "U r' U' R U' R' U2 r"
    ],
    "setup": "L' U2 L U L' U L U"
   },
   {
    "id": "cmll-anti-sune-columns",
    "name": "Anti Sune Columns",
    "group": "Anti Sune",
    "alg": "U2 R U R2 F' r F R U' r2 F r",
    "alt": [
     "U' R2 D R' U R D' R' U R' U' R U' R'",
     "U2 R' U' R U' R' U R' D' R U R' D R2",
     "U' R' F U2 F' R F R' U2 R F'"
    ],
    "setup": "L' U' L2 F R' D' L' F R2 U' R' U2"
   },
   {
    "id": "cmll-anti-sune-down-slash",
    "name": "Anti Sune Down Slash",
    "group": "Anti Sune",
    "alg": "U' F' L F L' U2 L' U2 L",
    "alt": [
     "U' F' r U r' U2 r' F2 r",
     "U' F' r U r' U2 L' U2 L",
     "U2 F R U' R' U R U2 R' U' F'"
    ],
    "setup": "L' U2 L U2 L F' L' F U"
   },
   {
    "id": "cmll-anti-sune-x",
    "name": "Anti Sune X",
    "group": "Anti Sune",
    "alg": "U' R U2 R' U2 R' F R F'",
    "alt": [
     "U' R U2 R' U2 r' F R F' M'",
     "U' R U R' U' R' F R2 U R' U' F'"
    ],
    "setup": "F R' F' R U2 R U2 R' U"
   },
   {
    "id": "cmll-anti-sune-up-slash",
    "name": "Anti Sune Up Slash",
    "group": "Anti Sune",
    "alg": "U' R' F R F' r U r'",
    "alt": [
     "U' r' F R F' r U R'",
     "U' L' U R U' L U R'",
     "U R' U L U' R U L'"
    ],
    "setup": "L F' L' F R' F' R U"
   },
   {
    "id": "cmll-anti-sune-left-bar",
    "name": "Anti Sune Left Bar",
    "group": "Anti Sune",
    "alg": "U R U2 R' F R' F' R U' R U' R'",
    "alt": [
     "R' U' R U' R' U R' F R F' U R",
     "U R U2 r' F R' F' r U' R U' R'",
     "U L' U' L U' L F' L' F L' U2 L"
    ],
    "setup": "R U R' U R' F R F' R U2 R' U'"
   },
   {
    "id": "cmll-l-best",
    "name": "L Best",
    "group": "L",
    "alg": "U' F' r U r' U' r' F r",
    "alt": [
     "U2 F R U' R' U' R U R' F'",
     "R2 D' R U' R' D R U R",
     "U' F' L F L' U' L' U L"
    ],
    "setup": "F R U' R' U R U R' F' U2"
   },
   {
    "id": "cmll-l-good",
    "name": "L Good",
    "group": "L",
    "alg": "U2 F R' F' R U R U' R'",
    "alt": [
     "U2 F R' F' r U R U' r'",
     "U2 R U R' U' R' F R F' R U R' U' R' F R F'",
     "U' r U' r' U' F' U F"
    ],
    "setup": "F R' F' R U R U' R' F R' F' R U R U' R' U2"
   },
   {
    "id": "cmll-l-pure",
    "name": "L Pure",
    "group": "L",
    "alg": "R U R' U R U' R' U R U' R' U R U2 R'",
    "alt": [
     "R U2 R' U' R U R' U' R U R' U' R U' R'",
     "U' R' U2 R U R' U' R U R' U' R U R' U R",
     "R U R' U r U' R' U R U' R' U R U2 r'"
    ],
    "setup": "R U R' U R U' R' U R U' R' U R U2 R'"
   },
   {
    "id": "cmll-l-front-commutator",
    "name": "L Front Commutator",
    "group": "L",
    "alg": "U2 R U2 R D R' U2 R D' R2",
    "alt": [
     "U2 R U2 r D r' U2 r D' r' R'",
     "R U R' U R' F R F' U2 R' F R F'",
     "U r' D' r U2 r' D r U2 r U r'"
    ],
    "setup": "R2 D R' U2 R D' R' U2 R' U2"
   },
   {
    "id": "cmll-l-diagonal",
    "name": "L Diagonal",
    "group": "L",
    "alg": "U2 R U2 R2 F R F' R U2 R'",
    "alt": [
     "U2 r U2 R2 F R F' R U2 r'",
     "R' U' R U R' F' R U R' U' R' F R2",
     "U R U2 R' F R' F' R2 U2 R'"
    ],
    "setup": "R U2 R' F R' F' R2 U2 R' U2"
   },
   {
    "id": "cmll-l-back-commutator",
    "name": "L Back Commutator",
    "group": "L",
    "alg": "U R' U2 R' D' R U2 R' D R2",
    "alt": [
     "U2 R U R' U' R' F R2 U' R' U R U R' F'",
     "U2 r D r' U2 r D' r' U2 r' U' r",
     "U R' U2 r' D' r U2 r' D r R"
    ],
    "setup": "R2 D' R U2 R' D R U2 R U'"
   }
  ]
 }
];
  if (typeof module !== 'undefined' && module.exports) module.exports = CASES; else root.CASES = CASES;
})(this);
