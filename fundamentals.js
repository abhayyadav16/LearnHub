
"use strict";

// =========================================
// LEARNHUB - COMPUTER SCIENCE FUNDAMENTALS
// 8 SEMESTERS
// =========================================


// =========================================
// 1. SUBJECT UNIT DATA
// =========================================

const subjectUnitData = {

    // SEMESTER 3

    "Data Structure": [
        "Introduction to Data Structures and Arrays",
        "Linked Lists",
        "Stacks and Queues",
        "Trees and Binary Search Trees",
        "Graphs, Searching and Sorting"
    ],

    "Discrete Structure": [
        "Set Theory and Relations",
        "Functions and Pigeonhole Principle",
        "Mathematical Induction",
        "Algebraic Structures and Groups",
        "Graph Theory"
    ],

    "Digital System": [
        "Number Systems and Boolean Algebra",
        "Logic Gates and Boolean Functions",
        "Combinational Logic Circuits",
        "Sequential Circuits and Flip Flops",
        "Registers, Counters and Memory"
    ],

    "Object Oriented Programming and Methodology": [
        "OOP Concepts and Introduction to C++",
        "Classes, Objects and Constructors",
        "Inheritance and Polymorphism",
        "Operator Overloading and Virtual Functions",
        "Exception Handling and File Handling"
    ],


    // SEMESTER 4

    "Mathematics-III": [
        "Probability and Random Variables",
        "Probability Distributions",
        "Correlation and Regression",
        "Sampling and Statistical Inference",
        "Numerical Methods"
    ],

    "Analysis and Design of Algorithms": [
        "Algorithm Analysis and Asymptotic Notations",
        "Divide and Conquer",
        "Greedy Algorithms",
        "Dynamic Programming",
        "Backtracking and Branch and Bound"
    ],

    "Software Engineering": [
        "Introduction to Software Engineering and SDLC",
        "Software Requirement Analysis",
        "Software Design and Architecture",
        "Software Testing and Quality Assurance",
        "Software Maintenance and Project Management"
    ],

    "Computer Organization and Architecture": [
        "Basic Computer Organization",
        "Register Transfer and Microoperations",
        "Computer Arithmetic and Processing Unit",
        "Memory Organization",
        "Input Output Organization"
    ],

    "Operating Systems": [
        "Introduction to Operating Systems",
        "Process Management and CPU Scheduling",
        "Process Synchronization and Deadlocks",
        "Memory Management",
        "File Systems and Disk Management"
    ],

    "Programming Practices": [
        "Programming Fundamentals",
        "Problem Solving and Modular Programming",
        "Object Oriented Programming Practices",
        "Data Handling and File Operations",
        "Debugging and Testing"
    ],

    "Cyber Security": [
        "Introduction to Cyber Security",
        "Cyber Threats and Vulnerabilities",
        "Cryptography Fundamentals",
        "Network and System Security",
        "Cyber Laws and Security Management"
    ],

    "Indian Knowledge System": [
        "Introduction to Indian Knowledge Systems",
        "Ancient Indian Mathematics and Science",
        "Indian Philosophy and Knowledge Traditions",
        "Traditional Technology and Architecture",
        "Contemporary Applications of Indian Knowledge"
    ],


    // SEMESTER 5

    "Theory of Computation": [
        "Finite Automata and Regular Languages",
        "Regular Expressions and Regular Grammars",
        "Context Free Grammars",
        "Pushdown Automata",
        "Turing Machines and Decidability"
    ],

    "Database Management Systems": [
        "Introduction to Database Systems and ER Model",
        "Relational Model and Relational Algebra",
        "SQL and Database Queries",
        "Functional Dependencies and Normalization",
        "Transactions, Concurrency and Recovery"
    ],


    // SEMESTER 6

    "Machine Learning": [
        "Introduction to Machine Learning",
        "Supervised Learning",
        "Unsupervised Learning",
        "Decision Trees and Ensemble Learning",
        "Model Evaluation and Neural Networks"
    ],

    "Computer Networks": [
        "Introduction to Computer Networks and OSI Model",
        "Data Link Layer",
        "Network Layer and Routing",
        "Transport Layer",
        "Application Layer and Network Security"
    ],


    // SEMESTER 7

    "Software Architectures": [
        "Introduction to Software Architecture",
        "Architectural Styles and Patterns",
        "Component Based Architecture",
        "Distributed and Service Oriented Architecture",
        "Architecture Evaluation and Documentation"
    ],


    // SEMESTER 8

    "Internet of Things": [
        "Introduction to Internet of Things",
        "IoT Architecture and Communication Models",
        "Sensors, Actuators and Embedded Systems",
        "IoT Protocols and Cloud Integration",
        "IoT Applications and Security"
    ],


    // PRACTICAL SUBJECTS / LABS

    "Data Structure Lab": [
        "Array Operations and Searching",
        "Sorting Algorithms Implementation",
        "Singly and Doubly Linked Lists",
        "Stack and Queue Implementation",
        "Trees and Graphs Implementation"
    ],

    "Digital System Lab": [
        "Logic Gates and Truth Tables",
        "Boolean Expression Verification",
        "Combinational Circuit Design",
        "Flip Flops and Sequential Circuits",
        "Counters and Registers"
    ],

    "OOPM Lab": [
        "Classes and Objects Programs",
        "Constructors and Destructors",
        "Inheritance Programs",
        "Function and Operator Overloading",
        "Polymorphism and File Handling"
    ],

    "Linux Lab": [
        "Linux Installation and Basic Commands",
        "File and Directory Management",
        "Shell Scripting",
        "Process Management",
        "Permissions and User Management"
    ],

    "Python Programming Lab": [
        "Python Basics and Data Types",
        "Conditional Statements and Loops",
        "Functions and Modules",
        "Lists, Tuples and Dictionaries",
        "File Handling and Exception Handling"
    ],

    "Data Analytics Lab": [
        "Introduction to Data Analytics",
        "Data Cleaning and Preprocessing",
        "Data Analysis Using Python",
        "Data Visualization",
        "Basic Statistical Analysis"
    ],

    "Skill Development Lab": [
        "Communication Skills",
        "Problem Solving",
        "Technical Presentation",
        "Group Discussion",
        "Interview Preparation"
    ],

    "Departmental Elective Lab": [
        "Elective Subject Practical 1",
        "Elective Subject Practical 2",
        "Elective Subject Practical 3",
        "Elective Subject Practical 4",
        "Elective Subject Practical 5"
    ],

    "Open Elective Lab": [
        "Open Elective Practical 1",
        "Open Elective Practical 2",
        "Open Elective Practical 3",
        "Open Elective Practical 4",
        "Open Elective Practical 5"
    ],

    "Departmental / Open Elective Lab": [
        "Elective Practical Introduction",
        "Practical Task 1",
        "Practical Task 2",
        "Practical Task 3",
        "Practical Task 4"
    ]

};


// =========================================
// 2. SEMESTER DATA
// =========================================

(function () {

    const semesterData = {

        1: [
            "Engineering Chemistry",
            "Mathematics-I",
            "English for Communication",
            "Basic Electrical and Electronics Engineering",
            "Engineering Graphics",
            "Manufacturing Practices"
        ],

        2: [
            "Engineering Physics",
            "Mathematics-II",
            "Basic Mechanical Engineering",
            "Basic Civil Engineering and Engineering Mechanics",
            "Basic Computer Engineering",
            "Language Lab and Seminars"
        ],

        3: [
            "Discrete Structure",
            "Data Structure",
            "Digital System",
            "Object Oriented Programming and Methodology",
            "Energy and Environmental Engineering",
            "Data Structure Lab",
            "Digital System Lab",
            "OOPM Lab"
        ],

        4: [
            "Mathematics-III",
            "Analysis and Design of Algorithms",
            "Software Engineering",
            "Computer Organization and Architecture",
            "Operating Systems",
            "Programming Practices",
            "Internship-II",
            "Cyber Security",
            "Indian Knowledge System"
        ],

        5: [
            "Theory of Computation",
            "Database Management Systems",
            "Departmental Elective",
            "Open Elective",
            "Linux Lab",
            "Python Programming Lab",
            "Internship-II Evaluation",
            "Minor Project-I"
        ],

        6: [
            "Machine Learning",
            "Computer Networks",
            "Departmental Elective",
            "Open Elective",
            "Data Analytics Lab",
            "Skill Development Lab",
            "Internship-III",
            "Minor Project-II"
        ],

        7: [
            "Software Architectures",
            "Departmental Elective",
            "Open Elective",
            "Departmental Elective Lab",
            "Open Elective Lab",
            "Major Project-I",
            "Internship-III Evaluation"
        ],

        8: [
            "Internet of Things",
            "Departmental Elective",
            "Open Elective",
            "Departmental / Open Elective Lab",
            "Major Project-II"
        ]

    };


    // =====================================
    // 2.1 SHARE SEMESTER DATA WITH DASHBOARD
    // =====================================

    window.learnHubSemesterData = semesterData;


    // =====================================
    // 3. GET HTML ELEMENTS
    // =====================================

    const fundamentalsSection =
        document.getElementById("fundamentalsSection");

    const semesterSection =
        document.getElementById("semesterSubjectsSection");

    const subjectSection =
        document.getElementById("subjectChaptersSection");

    const semesterTitle =
        document.getElementById("semesterTitle");

    const subjectTitle =
        document.getElementById("subjectTitle");

    const subjectList =
        document.getElementById("subjectList");

    const subjectChapterList =
        document.getElementById("subjectChapterList");

    const backToSemesters =
        document.getElementById("backToSemesters");

    const backToSubjects =
        document.getElementById("backToSubjects");

    const watchSubjectCourse =
        document.getElementById("watchSubjectCourse");


    // =====================================
    // 4. CHECK HTML ELEMENTS
    // =====================================

    if (
        !fundamentalsSection ||
        !semesterSection ||
        !subjectSection ||
        !semesterTitle ||
        !subjectTitle ||
        !subjectList ||
        !subjectChapterList
    ) {
        return;
    }


    // =====================================
    // 5. CHECK SELECTED COURSE
    // =====================================

    const params =
        new URLSearchParams(window.location.search);

    const selectedCourse =
        params.get("course");

    if (selectedCourse !== "core") {

        fundamentalsSection.hidden = true;
        semesterSection.hidden = true;
        subjectSection.hidden = true;

        return;
    }


    // =====================================
    // 6. INITIAL DISPLAY
    // =====================================

    fundamentalsSection.hidden = false;
    semesterSection.hidden = true;
    subjectSection.hidden = true;

    let activeSemester = 1;
    let activeSubject = "";


    // =====================================
    // 7. YOUTUBE LINK HELPERS
    // =====================================

    function makeYouTubeLink(query) {

        return "https://www.youtube.com/results?search_query="
            + encodeURIComponent(query);

    }


    function makeYouTubePlaylistLink(query) {

        return "https://www.youtube.com/results?search_query="
            + encodeURIComponent(query)
            + "&sp=EgIQAw%3D%3D";

    }


    function createLinkButton(text, url) {

        const button =
            document.createElement("button");

        button.className = "watch-lecture-btn";
        button.type = "button";
        button.textContent = text;

        button.addEventListener("click", function () {

            window.open(
                url,
                "_blank",
                "noopener,noreferrer"
            );

        });

        return button;

    }


    // =====================================
    // 8. BACK TO SEMESTERS
    // =====================================

    if (backToSemesters) {

        backToSemesters.addEventListener("click", function () {

            subjectSection.hidden = true;
            semesterSection.hidden = true;
            fundamentalsSection.hidden = false;

        });

    }


    // =====================================
    // 9. BACK TO SUBJECTS
    // =====================================

    if (backToSubjects) {

        backToSubjects.addEventListener("click", function () {

            subjectSection.hidden = true;
            semesterSection.hidden = false;
            fundamentalsSection.hidden = true;

        });

    }


    // =====================================
    // 10. SEMESTER BUTTON EVENTS
    // =====================================

    document.querySelectorAll(".semester-btn").forEach(function (button) {

        button.addEventListener("click", function () {

            activeSemester =
                Number(button.dataset.semester);

            const subjects =
                semesterData[activeSemester] || [];

            semesterTitle.textContent =
                "Semester " + activeSemester + " Subjects";

            subjectList.replaceChildren();

            subjects.forEach(function (subject) {

                const card =
                    document.createElement("div");

                card.className = "chapter-card";

                const heading =
                    document.createElement("h3");

                heading.textContent = subject;

                const exploreButton =
                    document.createElement("button");

                exploreButton.className = "watch-lecture-btn";
                exploreButton.type = "button";
                exploreButton.textContent = "Explore YouTube Lectures";

                exploreButton.addEventListener("click", function () {

                    showSubject(subject);

                });

                card.append(heading, exploreButton);

                subjectList.appendChild(card);

            });

            fundamentalsSection.hidden = true;
            subjectSection.hidden = true;
            semesterSection.hidden = false;

        });

    });


    // =====================================
    // 11. SHOW SUBJECT CHAPTERS
    // =====================================

    function showSubject(subject) {

        activeSubject = subject;

        subjectTitle.textContent = subject;

        subjectChapterList.replaceChildren();

        const units =
            subjectUnitData[subject];

        if (units && units.length > 0) {

            units.forEach(function (unitName, index) {

                const card =
                    document.createElement("div");

                card.className = "chapter-card";

                const info =
                    document.createElement("div");

                const heading =
                    document.createElement("h3");

                heading.textContent =
                    "Unit " + (index + 1) + ": " + unitName;

                const description =
                    document.createElement("p");

                description.textContent =
                    "Explore lectures for this unit.";

                const lectureButton =
                    createLinkButton(
                        "Watch Unit " + (index + 1),
                        makeYouTubeLink(
                            subject + " " + unitName + " RGPV BTech CSE"
                        )
                    );

                info.append(heading, description);

                card.append(info, lectureButton);

                subjectChapterList.appendChild(card);

            });

        } else {

            const card =
                document.createElement("div");

            card.className = "chapter-card";

            const heading =
                document.createElement("h3");

            heading.textContent =
                "Unit-wise syllabus not added yet";

            const description =
                document.createElement("p");

            description.textContent =
                "Explore the subject syllabus and available lectures.";

            const button =
                createLinkButton(
                    "Find Syllabus and Lectures",
                    makeYouTubeLink(
                        subject + " RGPV BTech CSE syllabus lectures"
                    )
                );

            card.append(heading, description, button);

            subjectChapterList.appendChild(card);

        }

        semesterSection.hidden = true;
        fundamentalsSection.hidden = true;
        subjectSection.hidden = false;

    }


    // =====================================
    // 12. OPEN SUBJECT FROM DASHBOARD LINK
    // =====================================

    const requestedSemester =
        Number(params.get("semester"));

    const requestedSubject =
        params.get("subject");

    if (
        requestedSemester >= 1 &&
        requestedSemester <= 8
    ) {

        const semesterButton = document.querySelector(
            '.semester-btn[data-semester="' + requestedSemester + '"]'
        );

        if (semesterButton) {

            semesterButton.click();

            if (requestedSubject) {

                const availableSubjects =
                    semesterData[requestedSemester] || [];

                if (availableSubjects.includes(requestedSubject)) {
                    showSubject(requestedSubject);
                }

            }

        }

    }


    console.log("LearnHub Fundamentals Initialized Successfully!");

})();
