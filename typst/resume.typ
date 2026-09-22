#import "@preview/fontawesome:0.5.0": *

// =============================================================================
// Configuration
// =============================================================================

#let primary = rgb(0, 79, 144)

#set page(
  paper: "us-letter",
  margin: (top: 1cm, bottom: 1cm, left: 1cm, right: 1cm),
)

#set text(size: 12pt)
#set par(leading: 0.65em, spacing: 0.65em)
#show link: set text(fill: primary)
#set list(marker: [•], indent: 4pt, body-indent: 6pt, spacing: 0.5cm)

// =============================================================================
// Layout helpers
// =============================================================================

#let cv-section(title) = {
  v(0.2cm)
  grid(
    columns: (auto, 1fr),
    column-gutter: 0.15cm,
    align(horizon)[
      #text(size: 14pt, fill: primary, weight: "bold")[#title]
    ],
    align(horizon)[
      #line(length: 100%, stroke: 0.8pt + black)
    ],
  )
  v(0.2cm)
}

#let cv-twocol(date, body) = {
  pad(x: 0.2cm)[
    #grid(
      columns: (1fr, 4.5cm),
      column-gutter: 0cm,
      body,
      align(right + top)[#date],
    )
  ]
  v(0.15cm)
}

#let cv-onecol(body) = {
  pad(x: 0.2cm, body)
  v(0.15cm)
}

// =============================================================================
// Header
// =============================================================================

#align(center)[
  #set text(fill: primary)

  #text(size: 30pt, weight: "bold")[Lucas Ahou]

  #v(0.2cm)

  #set text(size: 11pt)
  #fa-map-marker-alt(size: 10pt) #h(3pt)Louvain-la-Neuve, Belgium
  #h(8pt) · #h(8pt)
  #link("mailto:ahou.lucas@gmail.com")[#fa-envelope(size: 10pt) #h(3pt)ahou.lucas\@gmail.com]
  #h(8pt) · #h(8pt)
  #link("https://cv.lucasahou.com/")[#fa-link(size: 10pt) #h(3pt)cv.lucasahou.com]
  #h(8pt) · #h(8pt)
  #link("https://github.com/AhouLucas")[#fa-github(size: 10pt) #h(3pt)AhouLucas]
]

// =============================================================================
// About Me
// =============================================================================

#cv-section("About Me")

#cv-onecol[
  Engineering student with a Bachelor in Applied Mathematics and Computer Science. I am currently pursuing a Master's degree in Applied Mathematics at UCLouvain, with a growing interest in applying analytical and computational methods in the field of neuroscience — a direction I hope to continue pursuing further.

  #v(0.3em)
  // My master's thesis, supervised by Pr. Crèvecœur (IoNS/ICTEAM, UCLouvain), investigates how the sensorimotor system adapts reaching control when visual feedback is artificially delayed, building on the lab's optimal feedback control framework for modelling state estimation and control under sensory delay.
]

// =============================================================================
// Experience
// =============================================================================

#cv-section("Experience")

#cv-twocol("June 2026 – July 2026")[
  *UCLouvain (IoNS)*, Summer Intern
  - Automatization of PETSurfer's pipeline in the context of PET scans and biomarkers analysis for Alzheimer's disease
  - Developed a Python script and a TUI tool to facilitate the use of PETSurfer's pipeline for researchers
]

#cv-twocol("July 2025 – Aug 2025")[
  *N-SIDE S.A.*, Summer Intern
  - Worked on the development of a supply chain algorithm in the context of clinical testing
]

#cv-twocol("July 2024 – Aug 2024")[
  *UCLouvain (ICTEAM)*, Research Intern
  - Worked on the development of a Python package for an optimization method recommendation algorithm in the ICTEAM with Pr. François Glineur and Dr. Sofiane Tanji
]



// =============================================================================
// Education
// =============================================================================

#cv-section("Education")

#cv-twocol("Aug 2026 – Jan 2027")[
  *MEng in Applied and Computational Mathematics*, KTH
  - Participating in the Erasmus+ exchange program at KTH Royal Institute of Technology in Stockholm, Sweden
]

#cv-twocol("Sept 2025 – Present")[
  *MEng in Applied Mathematics*, UCLouvain
  - My master's thesis, supervised by Pr. Crèvecœur (IoNS/ICTEAM, UCLouvain), investigates how the sensorimotor system adapts reaching control when visual feedback is artificially delayed, building on the lab's optimal feedback control framework for modelling state estimation and control under sensory delay.
]

#cv-twocol("Sept 2022 – June 2025")[
  *BEng*, UCLouvain
  - Majors in Computer Science and Applied Mathematics (Average: 16.5/20)
]


// =============================================================================
// Grants & Awards
// =============================================================================


#cv-section("Grants & Awards")

#cv-twocol("Sept 2024")[
  *HackYeah 2024: Biggest Hackathon in Europe*
  - First place at Europe's biggest stationary hackathon in the cybersecurity task
]

#cv-twocol("2023-2024")[
  *4× Placements*
  - 1st and 2nd place at CECI-BEST 24h hackathons (3rd and 2nd editions), 3rd place at CECI-BEST 1st edition and at a Louvain-li-Nux gamejam
]

// #cv-twocol("April 2024")[
//   *Hackathon 24h 3rd edition organized by CECI-BEST*
//   - First place at CECI-BEST's 3rd edition hackathon
// ]

// #cv-twocol("March 2024")[
//   *Gamejam organized by Louvain-li-Nux*
//   - Third place at a gamejam organized by Louvain-li-Nux
// ]

// #cv-twocol("November 2023")[
//   *Hackathon 24h 2nd edition organized by CECI-BEST*
//   - Second place at CECI-BEST's 2nd edition hackathon
// ]

// #cv-twocol("March 2023")[
//   *Hackathon 24h 1st edition organized by CECI-BEST*
//   - Third place at CECI-BEST's 1st edition hackathon
// ]


// =============================================================================
// Technical Skills
// =============================================================================

#cv-section("Technical Skills")

#cv-onecol[
  *Areas of Specialization*: Applied Mathematics, Mathematical Modelling, Numerical Methods, Fast Implementations

  *Programming*: Python (Fluent), C/C++ (Fluent), Java (Intermediate), Rust (Beginner), TypeScript (Beginner), Golang (Beginner)

  *Others*: OpenCL, Docker, Version Control (Git), SQLite, Python Packages (NumPy, SciPy, Pandas, Matplotlib)
]


// =============================================================================
// Projects
// =============================================================================

#cv-section("Projects")

#cv-onecol[
  #link("https://petsurfer-pipeline.readthedocs.io")[#fa-link(size: 10pt) #h(3pt)*PETSurfer Pipeline*]
  - Automatization of PETSurfer's pipeline in the context of PET scans and biomarkers analysis for Alzheimer's disease
]

#cv-onecol[
  #link("https://github.com/AhouLucas/LBVH-GPU")[#fa-github(size: 10pt) #h(3pt)*LBVH GPU*]
  - GPU-accelerated LBVH tree construction for fast particle collision detection
]

#cv-onecol[
  #link("https://github.com/AhouLucas")[#fa-github(size: 10pt) #h(3pt)*Other Projects*]
  - Many other projects including course projects covering topics such as optimization, efficient programming, numerical methods, mathematical modelling, etc. as well as diverse personal ones
]

// #cv-onecol[
//   #link("https://github.com/Team-Denis/HackYeah2024")[#fa-github(size: 10pt) #h(3pt)*Scam Detection*]
//   - HackYeah 2024 winning project: Developed a browser extension that detects scam online stores
// ]

// #cv-onecol[
//   #link("https://github.com/Team-Denis/DenisTetris")[#fa-github(size: 10pt) #h(3pt)*Tetris AI Bot*]
//   - Tetris bot using NEAT genetic algorithm
// ]

// #cv-onecol[
//   #link("https://github.com/AhouLucas/nes-emulator")[#fa-github(size: 10pt) #h(3pt)*NES Emulator*]
//   - NES Emulator written entirely in C
// ]

// #cv-onecol[
//   #link("https://github.com/AhouLucas/chip8-emulator")[#fa-github(size: 10pt) #h(3pt)*CHIP-8 Emulator*]
//   - CHIP-8 Interpreter written entirely in C
// ]

// =============================================================================
// Languages
// =============================================================================

#cv-section("Languages")

#cv-onecol[
  French (Native), English (C1), Dutch (A2), Aramaic (A2)
]
