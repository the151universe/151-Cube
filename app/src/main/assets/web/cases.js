/* GENERATO da tools/fai-casi.js — non si modifica a mano. Ogni algoritmo è provato dal modello (tests/run.mjs). */
(function (root) {
  var CASES = [
 {
  "id": "oll",
  "short": "OLL",
  "showBottom": false,
  "name": "Step 2 · Top face (OLL)",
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
     "R' D R2 F2 D R'"
    ],
    "setup": "R U2 R' U' R U' R'"
   },
   {
    "id": "oll-3",
    "n": 3,
    "name": "T",
    "alg": "R U R' U' R' F R F'",
    "alt": [
     "F R U R' U' F'"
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
  "short": "PBL",
  "showBottom": true,
  "name": "Step 3 · Both layers (PBL)",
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
    "setup": "R2 F2 U R U R' U R U' R y' U2"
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
    "setup": "x2 F U R U R' F' R U2 L U' R"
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
 }
];
  if (typeof module !== 'undefined' && module.exports) module.exports = CASES; else root.CASES = CASES;
})(this);
