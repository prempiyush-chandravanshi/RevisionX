const emptyLinks = {
  notes: "",
  pyqs: "",
  shivani: "",
  playlist: "",
  oneShot: "",
}

// Contributors: keep unused resource links as "".
// Add only direct Drive/YouTube URLs here; the UI will show "soon" for blank links.
// Example:
// subject("CS303 - Data Structures", ["Stacks", "Trees"], { notes: "DRIVE_LINK", shivani: "DRIVE_LINK", playlist: "YOUTUBE_LINK" })
function subject(name, units = [], links = {}) {
  return {
    name,
    units,
    links: { ...emptyLinks, ...links },
    important: ["Unit-wise notes", "PYQ practice", "One-shot revision"],
  }
}

export const semesters = [
  {
    number: 1,
    title: "CSE 1st Semester",
    code: "CSE-01",
    focus: "Engineering foundation, mathematics, physics, communication and basic programming.",
    schemeStatus: "Common first year scheme",
    roadmap: ["Explore career paths, programming languages, and tech stacks before choosing a direction.", "Prepare Engineering Graphics and BEEE properly because many first-year students find them tricky.", "Keep Mathematics, lab files, and communication work consistent from the first month."],
    links: { scheme: "https://drive.google.com/file/d/1Qa-p3xK-L3wj895ZLBDm2HwtPR0CJhS9/view?usp=drive_link", syllabus: "https://drive.google.com/file/d/1A6t8BNrYmTn5F0RgWhXP7jRr-SFluSyG/view?usp=drive_link", notesFolder: "", pyqFolder: "" },
    subjects: [
      subject("BT101 - Chemistry", ["Water Analysis, Treatments and Industrial Applications", "Boiler Problems & softening methods", "Lubricants & Lubrication", "Polymer & Polymerization", "Phase Equilibrium & Corrosion", "Spectroscopic Techniques & Applications", "Periodic Properties"], {
        notes: "",
        pyqs: "",
        playlist: "https://youtube.com/playlist?list=PL7IhposCM6bVt3xn0pU8ZjnATp9YsFXOt&si=B1A5EXcvC8C5e3Z-",
        oneShot: "",
      }),
      subject("BT102 - Engineering Mathematics - I (M1) ", ["Calculus I", "Calculus II", "Sequence & Series", "Vector Spaces", "Matrices"], {
        notes: "",
        pyqs: "",
        playlist: "https://youtube.com/playlist?list=PLU6SqdYcYsfLPxjd-k-MaoG7qgRQ-2fKc&si=KYut2Laf-tScV1H3",
        oneShot: "",
      }),
      subject("BT103 - English For Communication", ["Identifying Common errors in writing", "Vocabulary building & Comprehension", "Communications", "Developing Writing Skills", "Business Correspondence"], {
        notes: "",
        pyqs: "",
        playlist: "",
        oneShot: "",
      }),
      subject("BT104 - Basic Electrical And Electronics Engineering (BEEE)", ["D.C. Circuits", "1- phase AC Circuits", "Magnetic Circuits", "Electrical Machines", "Basic Electronics"], {
        notes: "",
        pyqs: "",
        playlist: "",
        oneShot: "",
      }),
      subject("BT105 - Engineering Graphics", ["Introduction to Engineering Drawing, Scales & Curves", "Projection of Points and Lines", "Projection of Planes and Solids", "Sections of Solids & Development of Surfaces", "Isometric Projection", "CAD/AutoCAD Basics"], {
        notes: "",
        pyqs: "",
        playlist: "https://youtube.com/playlist?list=PLIhUrsYr8yHx0C3ebAW-FQxTP8ig8-QxU&si=zZUcahu-hj7K2a6Q",
        oneShot: "",
      }),
      subject("BT106 - Manufacturing Practices", ["Manufacturing Methods", "CNC & Additive Manufacturing", "Fitting Shop", "Electrical & Electronics", "Carpentry", "Plastic Moulding & Glass Cutting", "Metal Casting", "Welding"], {
        notes: "",
        pyqs: "",
        playlist: "",
        oneShot: "",
      }),
    ]
  },
  {
    number: 2,
    title: "CSE 2nd Semester",
    code: "CSE-02",
    focus: "Core science foundation with C programming, chemistry and engineering basics.",
    schemeStatus: "Common first year scheme",
    roadmap: ["Build daily C/C++ problem-solving habits and understand basic computer engineering concepts.", "Give extra practice to Mathematics II, Physics, Mechanics, and first-year drawing/lab-heavy subjects.", "Start small projects and explore web development, DSA, and Git without ignoring semester exams."],
    links: { scheme: "https://drive.google.com/file/d/1Qa-p3xK-L3wj895ZLBDm2HwtPR0CJhS9/view?usp=drive_link", syllabus: "https://drive.google.com/file/d/1A6t8BNrYmTn5F0RgWhXP7jRr-SFluSyG/view?usp=drive_link", notesFolder: "", pyqFolder: "" },
    subjects: [
      subject("BT201 - Physics", ["Wave Nature of Particles & The Schrodinger Equation", "Wave Optics", "Introduction to Solids", "Lasers", "Fiber Optics & Advanced Materials"], {
        notes: "",
        pyqs: "",
        playlist: "https://youtube.com/playlist?list=PLL7liBDYa4YZtLjIcXFIecL3nq7cnhm0F&si=9Ve2Ce1RWIYkq3yG",
        oneShot: "",
      }),
      subject("BT202 - Engineering Mathematics II (M2)", ["Ordinary Differential Equations I", "Ordinary Differential Equations II", "Partial Differential Equations", "Functions of Complex Variable", "Vector Calculus"], {
        notes: "",
        pyqs: "",
        playlist: "https://youtube.com/playlist?list=PLU6SqdYcYsfLPxjd-k-MaoG7qgRQ-2fKc&si=2fPQEqlUV5pPPg19",
        oneShot: "",
      }),
      subject("BT203 - Basic Mechanical Engineering", ["Materials & Classification", "Measurement & Production Engineering", "Fluids & Flow Measurement", "Thermodynamics & Steam Engineering", "Reciprocating Machines"], {
        notes: "",
        pyqs: "",
        playlist: "",
        oneShot: "",
      }),
      subject("BT204 - Basic Civil Engineering", ["Building Materials & Construction", "Surveying & Positioning", "Mapping & Sensing", "Forces and Equilibrium", "Centre of Gravity and Moment of Inertia"], {
        notes: "",
        pyqs: "",
        playlist: "",
        oneShot: "",
      }),
      subject("BT205 - Basic Computer Engineering", ["Computer & Operating System", "Introduction to Algorithms & C++", "Object & Classes and Introduction to Data Structure", "Computer Networking & Computer Security Basics", "Database Management System & Cloud Computing"], {
        notes: "",
        pyqs: "",
        playlist: "",
        oneShot: "",
      }),
    ],
  },
  {
    number: 3,
    title: "CSE 3rd Semester",
    code: "CSE-03",
    focus: "Computer science core begins with data structures, digital systems and OOP.",
    schemeStatus: "Branch core starts",
    roadmap: ["Start deep preparation from this semester because these CS core subjects are common in GATE, ISRO, DRDO, BARC, NIC, and many other exams.", "Make Data Structures your main career subject and solve problems every week.", "Revise Discrete Mathematics, Digital Systems, and OOP regularly because they support DSA, algorithms, and CS fundamentals."],
    links: { scheme: "https://drive.google.com/file/d/144U5cAOjkc2IBOvLFBzbvExyIPjlTQJP/view?usp=drive_link", syllabus: "https://drive.google.com/file/d/1m9NxIVs0MeIkUaARD0pAbV6Lc3A8_j9O/view?usp=drive_link", notesFolder: "", pyqFolder: "" },
    subjects: [
      subject("ES301 - Energy and Environmental Engineering", ["Energy Science", "Ecosystems", "Biodiversity and its conservation", "Environmental Pollution", "Solid Waste Management"], {
        notes: "",
        pyqs: "",
        playlist: "",
        oneShot: "",
      }),
      subject("CS302 - Discrete Mathematics", ["Set Theory and Logic", "Algebraic Structures", "Relations and Functions", "Graph Theory", "Combinatorics"], {
        notes: "",
        pyqs: "",
        playlist: "https://youtube.com/playlist?list=PLIPZ2_p3RNHgjPQN2GtCVOCgrkH2zCkSU&si=ISK9f2M1CLl44ubM",
        oneShot: "",
      }),
      subject("CS303 - Data Structures", ["Analysis of Algorithms and Linear Data Structures", "Stacks and Queues", "Trees", "Graphs", "Sorting and Searching"], {
        notes: "",
        pyqs: "",
        playlist: "https://youtube.com/playlist?list=PLOG_8OlGMp70uzn7vj3F2vMenRztQ7JXj&si=FkW4cLVTl_3IueN6",
        oneShot: "",
      }),
      subject("CS304 - Digital Systems", ["Number Systems and Boolean Algebra", "Combinational Circuits", "Sequential Circuits", "Asynchronous Sequential Logic", "Logic Families and Memory"], {
        notes: "",
        pyqs: "",
        playlist: "https://youtube.com/playlist?list=PLir19lgiavA0EKRRN3xdARy_z44hKhNQc&si=0wSKMeK7ElZlVU6H",
        oneShot: "",
      }),
      subject("CS305 - Object Oriented Programming & Methodology", ["Introduction to Object Oriented Programming", "Classes and Objects", "Inheritance and Polymorphism", "Exception Handling and Multithreading", "I/O Streams and File Handling"], {
        notes: "",
        pyqs: "",
        playlist: "https://youtube.com/playlist?list=PLo4m8hx3sbb_tmpyToTT62LMUcl1Jtomu&si=PA521gMBTcFynQqK-",
        oneShot: "",
      })
    ],
  },
  {
    number: 4,
    title: "CSE 4th Semester",
    code: "CSE-04",
    focus: "Algorithms, operating systems, DBMS and software engineering fundamentals.",
    schemeStatus: "Core CS subjects",
    roadmap: ["Prepare Algorithms, Operating Systems, DBMS, and COA in depth because they are core for GATE, ISRO, DRDO, BARC, NIC, and technical interviews.", "Practice algorithm dry runs, complexity analysis, and common DSA patterns every week.", "Keep Software Engineering and Mathematics III exam-ready with notes, PYQs, and short revision sheets."],
    links: { scheme: "https://drive.google.com/file/d/19rCsECl94L5cwed8MuJ4XyoKKX_xZc5D/view?usp=drive_link", syllabus: "https://drive.google.com/file/d/1C1to258bX-fiLTLdWz4yrnW-diNVD3nD/view?usp=drive_link", notesFolder: "", pyqFolder: "" },
    subjects: [
      subject("BT401 - Engineering Mathematics III (M3)", ["Numerical Methods I", "Numerical Methods II", "Numerical Methods III", "Transform Calculus", "Concept of Probability"], {
        notes: "",
        pyqs: "",
        playlist: "https://youtube.com/playlist?list=PLovLEjwi_wfBlO3CFc1zVLeRliCR3L54b&si=i9R6MsZiyOZ2eCJU",
        oneShot: "",
      }),
      subject("CS402 - Analysis Design Of Algorithms", ["Introduction and Divide & Conquer", "Greedy Strategy", "Dynamic Programming", "Backtracking and Branch & Bound", "Trees and Graph Traversals"], {
        notes: "",
        pyqs: "",
        playlist: "https://youtube.com/playlist?list=PLDN4rrl48XKpZkf03iYFl-O29szjTrs_O&si=oqOXEnd4Up1n7kfw",
        oneShot: "",
      }),
      subject("CS403 - Software Engineering", ["Software Product and Process Models", "Software Requirements Analysis & Specification", "Software Design", "Software Analysis and Testing", "Software Maintenance and Project Management"], {
        notes: "",
        pyqs: "",
        playlist: "https://youtube.com/playlist?list=PLxCzCOWd7aiEed7SKZBnC6ypFDWYLRvB2&si=lnWue4Pt07HOQMz5",
        oneShot: "",
      }),
      subject("CS404 - Computer Organization & Architecture", ["Basic Structure of Computer & Control Unit Organization", "Computer Arithmetic", "Input Output Organization", "Memory Organization", "Multiprocessors"], {
        notes: "",
        pyqs: "",
        playlist: "https://youtube.com/playlist?list=PLG9aCp4uE-s0xddCBjwMDnEVyc523WbA2&si=O5tQXNqYrLkzIEFu",
        oneShot: "",
      }),
      subject("CS405 - Operating Systems", ["Introduction to Operating Systems", "Process Management", "Deadlocks and Memory Management", "File Management and I/O Management", "Linux Operating System"], {
        notes: "",
        pyqs: "",
        playlist: "https://youtube.com/playlist?list=PLG9aCp4uE-s17rFjWM8KchGlffXgOzzVP&si=mqETqoz-HN0paXM_",
        oneShot: "",
      })
    ],
  },
  {
    number: 5,
    title: "CSE 5th Semester",
    code: "CSE-05",
    focus: "Advanced core subjects with theory, web, compiler basics and professional preparation.",
    schemeStatus: "Advanced core plus electives",
    roadmap: ["Study TOC and DBMS deeply because they are repeated in GATE-level and government technical exams.", "Build one web project using frontend, backend, database, and deployment basics.", "Start structured revision of DSA, OS, DBMS, CN, OOP, TOC, and aptitude for placements and competitive exams."],
    links: { scheme: "https://drive.google.com/file/d/1JtwvjmnJJr2EykKpk1iRyCTKHHYUZkC2/view?usp=drive_link", syllabus: "https://drive.google.com/file/d/1riY3iQ6ViRcFU2T85HhsgVRulfnKh4FI/view?usp=drive_link", notesFolder: "", pyqFolder: "" },
    subjects: [
      subject("CS501 - Theory of Computation", ["Mathematical Preliminaries & Finite Automata", "Regular Expressions & Languages", "Context Free Grammars & Pushdown Automata", "Turing Machines", "Chomsky Hierarchy & Computability"], {
        notes: "",
        pyqs: "",
        playlist: "https://youtube.com/playlist?list=PLIPZ2_p3RNHhXeEdbXsi34ePvUjL8I-Q9&si=yz0PmMyzAbLMJkZO",
        oneShot: "",
      }),
      subject("CS502 - Database Management Systems", ["DBMS Concepts & Architecture", "Relational Model & Relational Algebra", "SQL Queries & Normalization", "Transaction Processing & Concurrency Control", "Database Storage & Query Optimization"], {
        notes: "",
        pyqs: "",
        playlist: "https://youtube.com/playlist?list=PL3eEXnCBViH8y4nMdFH27hbDBsSxoJnV_&si=OpV6d71-uPFR5SQg",
        oneShot: "",
      }),
      subject("CS503(A) - Data Analytics", ["Descriptive Statistics", "Introduction to Big Data", "Big Data Technologies & Hadoop", "MapReduce Programming & NoSQL", "Mining Social Network Graphs"], {
        notes: "",
        pyqs: "",
        playlist: "",
        oneShot: "",
      }),
      subject("CS503(C) - Cyber Security", ["Introduction to Cyber Crime", "Cyber Attacks & Web Jacking", "Cyber Crime & Criminal Justice System", "The Indian Evidence Act & Information Technology Act", "Tools & Methods used in Cybercrime"], {
        notes: "",
        pyqs: "",
        playlist: "",
        oneShot: "",
      }),
      subject("CS504 - Internet & Web Technologies", ["WWW Concepts & HTTP Protocol", "HTML Fundamentals", "CSS & JavaScript", "XML & Server Side Scripting", "PHP & MySQL Integration"], {
        notes: "",
        pyqs: "",
        playlist: "",
        oneShot: "",
      })
    ],
  },
  {
    number: 6,
    title: "CSE 6th Semester",
    code: "CSE-06",
    focus: "System design mindset, cloud, AI, security and project-oriented learning.",
    schemeStatus: "Advanced systems and project work",
    roadmap: ["Study Computer Networks and Compiler Design in depth because they are important for GATE, ISRO, DRDO, BARC, NIC, and core CS interviews.", "Make the minor project resume-worthy with GitHub, screenshots, and a clear problem statement.", "Explore cloud, cybersecurity, AI/data, and backend stacks through practical mini tasks."],
    links: { scheme: "https://drive.google.com/file/d/1VIHCjNo9wgLvaFec7XOFkjM7ZPT3QeEh/view?usp=drive_link", syllabus: "https://drive.google.com/file/d/167BbOfLGyHbI5WHOz7NOWZNVDbcsIUb2/view?usp=drive_link", notesFolder: "", pyqFolder: "" },
    subjects: [
      subject("CS601 - Machine Learning", ["Introduction to Machine Learning", "Neural Networks Foundations", "Convolutional Neural Networks (CNNs)", "Sequence Models & Reinforcement Learning", "Probabilistic & Advanced Models"], {
        notes: "",
        pyqs: "",
        playlist: "",
        oneShot: "",
      }),
      subject("CS602 - Computer Networks", ["Computer Network Architecture & Layered Models", "Data Link Layer Protocols", "MAC Sublayer & High Speed LANs", "Network Layer Routing & Congestion Control", "Transport & Application Layer Protocols"], {
        notes: "",
        pyqs: "",
        playlist: "https://youtube.com/playlist?list=PLOG_8OlGMp73hMyn-WX1M2Q4ON98DmaRq&si=gOOh_mR6a0vKvSd5",
        oneShot: "",
      }),
      subject("CS603 - Compiler Design", ["Introduction to Compiling & Lexical Analysis", "Syntax Analysis & Syntax Directed Translation", "Type Checking & Run Time Environment", "Code Generation", "Code Optimization"], {
        notes: "",
        pyqs: "",
        playlist: "https://youtube.com/playlist?list=PLC36xJgs4dxGCgQEpXPlP80EMo0kgsJCo&si=Z4hHkwaBI6-ypIm1",
        oneShot: "",
      }),
      subject("CS604 - Project Management", ["Conventional Software Management", "Software Management Process Framework", "Software Management Disciplines & Iterative Planning", "Project Organizations, Automation & Control", "Modern Project Profiles & Next-Generation Economics"], {
        notes: "",
        pyqs: "",
        playlist: "",
        oneShot: "",
      })
    ],
  },
  {
    number: 7,
    title: "CSE 7th Semester",
    code: "CSE-07",
    focus: "Career preparation, electives, major project and industry-ready skills.",
    schemeStatus: "Electives and major project",
    roadmap: ["Revise complete CS fundamentals from 3rd to 6th semester: DSA, OS, DBMS, CN, TOC, Compiler, COA, and Digital Systems.", "Finish a working MVP of the major project and document your role clearly.", "Focus hard on placements and competitive exams with DSA, aptitude, resume, LinkedIn, and mock interviews."],
    links: { scheme: "https://drive.google.com/file/d/1IgFlRE2N5LGhXzzZJmskqaTO-me87N00/view?usp=drive_link", syllabus: "https://drive.google.com/file/d/1f3ayNkMokmk8NZMJVzQCrrLMKisAZvN5/view?usp=drive_link", notesFolder: "", pyqFolder: "" },
    subjects: [
      subject("CS701 - Software Architectures", ["Overview of Software Development & Quality Models", "Architecture Business Cycle & Reference Models", "Shared Information Systems & Architectural Styles", "Guidance and User Interface Guidance", "Architecture Design and Evaluation"], {
        notes: "",
        pyqs: "",
        playlist: "",
        oneShot: "",
      }),
      subject("CS702 - Data Mining and Data Warehousing", ["Data Warehousing Concepts & OLAP Technology", "Data Preprocessing & Data Mining Primitives", "Association Rule Mining & Advanced Association Rules", "Classification and Prediction Techniques", "Cluster Analysis & Complex Data Mining"], {
        notes: "",
        pyqs: "",
        playlist: "",
        oneShot: "",
      }),
      subject("CS703(A) - Cloud Computing", ["Cloud Computing Fundamental & Architectural Framework", "Virtualization & Cloud Infrastructure Management", "Data in Cloud, GFS, HDFS & Map-Reduce Model", "Cloud Security Challenges & Privacy Fundamentals", "Cloud Tools, Governance & Enterprise Application Design"], {
        notes: "",
        pyqs: "",
        playlist: "",
        oneShot: "",
      })
    ],
  },
  {
    number: 8,
    title: "CSE 8th Semester",
    code: "CSE-08",
    focus: "Final project, internship, placements and portfolio completion.",
    schemeStatus: "Final project and internship",
    roadmap: ["Use this semester for final revision of core CS subjects if you are targeting GATE, ISRO, DRDO, BARC, NIC, or similar exams.", "Complete the final project report, presentation, demo video, and deployment link early.", "Polish internship proof, portfolio, GitHub, resume, and job applications while keeping final-semester requirements clear."],
    links: { scheme: "https://drive.google.com/file/d/1jCIIfpcPEgqThkuw42DU26u4OPphnwhH/view?usp=drive_link", syllabus: "https://drive.google.com/file/d/1GaSHvA-fhoE-f5YYr5wvSAe0q8LPTUp6/view?usp=drive_link", notesFolder: "", pyqFolder: "" },
    subjects: [
      subject("CS801 - Internet of Things", ["IoT Definition, Characteristics & Conceptual Framework", "Review of Basic Microcontrollers & Interfacing", "IoT Protocols, Network Layers & Communication", "IoT Cloud Platforms & Data Analytics Overview", "IoT Security Challenges & Real-world Applications"], {
        notes: "",
        pyqs: "",
        playlist: "",
        oneShot: "",
      }),
      subject("CS802(B) - Cyber Law and Ethics", ["Intellectual Property Rights & Cyber Space Jurisprudence", "Digital Signatures & The Indian Information Technology Act 2000", "Cyber Crimes, Web Jacking & Criminal Justice System", "E-Commerce Regulation & Electronic Record Management", "Ethical Hacking Concepts & Privacy in Digital Era"], {
        notes: "",
        pyqs: "",
        playlist: "",
        oneShot: "",
      })
    ],
  },
]

export const skillTracks = [
  {
    title: "Web Development",
    description: "HTML, CSS, JavaScript, React, backend basics and projects.",
    topics: ["Frontend basics", "React", "Node and APIs", "Projects"],
    links: { playlist: "https://youtube.com/playlist?list=PLbtI3_MArDOk_A-GnYHPOiHSxlK2Vd3Zn&si=PN-c_Rh0dxHnLEiD", roadmap: "", projectIdeas: "", notes: "" },
  },
  {
    title: "DSA and Problem Solving",
    description: "Placement ke liye arrays se graphs tak structured practice.",
    topics: ["C++/Java basics", "DSA sheets", "Patterns", "Mock tests"],
    links: { playlist: "https://youtube.com/playlist?list=PLgUwDviBIf0oF6QL8m22w1hIDC1vJ_BHz&si=VgQ-ijot95dbUtW_", roadmap: "", dsaSheet: "", practice: "" },
  },
  {
    title: "TCS NQT",
    description: "TCS NQT ke liye aptitude, reasoning, coding, verbal aur previous questions.",
    topics: ["Aptitude", "Reasoning", "Verbal", "Coding", "Previous papers"],
    links: { syllabus: "", playlist: "", practiceSet: "", previousPapers: "" },
  },
  {
    title: "Hiring Exams",
    description: "Common service-based and product-based hiring exams ke resources.",
    topics: ["Infosys", "Wipro", "Cognizant", "Accenture", "Capgemini", "AMCAT"],
    links: { aptitude: "", coding: "", verbal: "", companyWise: "" },
  },
  {
    title: "Aptitude and Reasoning",
    description: "Quant, logical reasoning, verbal ability aur exam-wise practice material.",
    topics: ["Quant", "Logical reasoning", "Verbal", "Puzzles", "Mock tests"],
    links: { playlist: "https://youtube.com/playlist?list=PLC36xJgs4dxE43Au1FGRQvwHTr7NbgDCS&si=TfXSyIETcQhaySA7", formulaSheet: "", practiceSet: "https://www.indiabix.com/", mocks: "" },
  },
  {
    title: "Interview Preparation",
    description: "CS fundamentals, HR questions, resume, projects and mock interview prep.",
    topics: ["OS", "DBMS", "CN", "OOP", "HR", "Resume"],
    links: { coreCs: "", hrQuestions: "", resumeGuide: "", mockInterview: "" },
  },
  {
    title: "DevOps",
    description: "Git, Linux, Docker, CI/CD, cloud deployment and monitoring.",
    topics: ["Linux", "GitHub Actions", "Docker", "AWS basics"],
    links: { playlist: "https://youtube.com/playlist?list=PLAdTNzDIZj_8BerYwx-rUjmVkj6A9vD9_&si=2xX7m2Wl3aTWOuqS", roadmap: "", projectIdeas: "", cheatsheet: "" },
  },
  {
    title: "AI and Data",
    description: "Python, ML basics, notebooks, data analysis and project ideas.",
    topics: ["Python", "Pandas", "ML basics", "Mini projects"],
    links: { playlist: "", roadmap: "", projectIdeas: "", notebooks: "" },
  },
]

export const supportDetails = {
  // These links power the suggestion email and support cards.
  email: "prempiyush29@gmail.com",
  instagram: "https://www.instagram.com/imm__prem",
  githubRepo: "",
}

export const latestResources = [
  { title: "CSE semester scheme slots ready", type: "Scheme", href: "#/semesters" },
  { title: "Subject-wise notes structure added", type: "Notes", href: "#/semesters" },
  { title: "Coding skills playlists section", type: "Skills", href: "#/skills" },
]
