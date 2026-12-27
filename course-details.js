
/* =====================================
   LEARNHUB - COURSE DETAILS
===================================== */

"use strict";

// =====================================
// 1. COURSE INFORMATION
// =====================================

const coursesData = {
    programming: {
        title: "Programming Languages",
        description: "Learn programming fundamentals, logic building and problem-solving using popular programming languages."
    },

    web: {
        title: "Web Development",
        description: "Learn HTML, CSS and JavaScript to build modern responsive websites."
    },

    core: {
        title: "Computer Science Fundamentals",
        description: "Explore B.Tech Computer Science subjects across all eight semesters."
    },

    placement: {
        title: "Campus Recruitment Training",
        description: "Prepare for placements with aptitude, reasoning, communication and interview preparation."
    }
};

// =====================================
// 2. GET SELECTED COURSE
// =====================================

const urlParams = new URLSearchParams(window.location.search);
const selectedCourse = urlParams.get("course");

// =====================================
// 3. GET HTML ELEMENTS
// =====================================

const courseTitle = document.getElementById("courseTitle");
const courseDescription = document.getElementById("courseDescription");

const programmingSection = document.getElementById("programmingSection");
const webDevelopmentSection = document.getElementById("webDevelopmentSection");
const fundamentalsSection = document.getElementById("fundamentalsSection");
const languageLecturesSection = document.getElementById("languageLecturesSection");

// =====================================
// 4. DISPLAY COURSE INFORMATION
// =====================================

if (coursesData[selectedCourse]) {
    courseTitle.textContent = coursesData[selectedCourse].title;
    courseDescription.textContent = coursesData[selectedCourse].description;
} else {
    courseTitle.textContent = "Course Not Found";
    courseDescription.textContent =
        "Please return to Explore Courses and select a valid course.";
}

// =====================================
// 5. LANGUAGE DATA
// =====================================

const languageData = {
    c: {
        title: "C Programming",
        playlistUrl: "https://www.youtube.com/playlist?list=PLu0W_9lII9aiXlHcLx-mDH1Qul38wD3aR",
        chapters: [
            "Introduction to C Programming",
            "Variables and Data Types",
            "Operators and Expressions",
            "Input and Output",
            "Conditional Statements",
            "Loops",
            "Arrays",
            "Strings",
            "Functions",
            "Pointers",
            "Structures and Unions",
            "File Handling"
        ]
    },

    cpp: {
        title: "C++ Programming",
        playlistUrl: "https://www.youtube.com/playlist?list=PLu0W_9lII9agpFUAlPFe_VNSlXW5uE0YL",
        chapters: [
            "Introduction to C++",
            "Variables and Data Types",
            "Operators and Expressions",
            "Conditional Statements",
            "Loops",
            "Functions",
            "Arrays and Strings",
            "Pointers and References",
            "Object Oriented Programming",
            "Classes and Objects",
            "Inheritance",
            "Polymorphism",
            "Exception Handling",
            "File Handling",
            "STL Basics"
        ]
    },

    java: {
        title: "Java Programming",
        playlistUrl: "https://www.youtube.com/playlist?list=PLu0W_9lII9agS67Uits0UnJyrYiXhDS6q",
        chapters: [
            "Introduction to Java",
            "Java Environment and Setup",
            "Variables and Data Types",
            "Operators",
            "Conditional Statements",
            "Loops",
            "Arrays and Strings",
            "Methods",
            "Classes and Objects",
            "Constructors",
            "Inheritance",
            "Polymorphism",
            "Abstraction and Encapsulation",
            "Exception Handling",
            "Collections Framework"
        ]
    },

    python: {
        title: "Python Programming",
        playlistUrl: "https://www.youtube.com/watch?v=UrsmFxEIp5k",
        chapters: [
            "Introduction to Python",
            "Python Installation and Setup",
            "Variables and Data Types",
            "Operators",
            "Input and Output",
            "Conditional Statements",
            "Loops",
            "Strings",
            "Lists and Tuples",
            "Sets and Dictionaries",
            "Functions",
            "Modules and Packages",
            "Object Oriented Programming",
            "File Handling",
            "Exception Handling"
        ]
    },

    html: {
        title: "HTML",
        playlistUrl: "https://www.youtube.com/watch?v=k2DSi1zGEc8",
        chapters: [
            "Introduction to HTML",
            "HTML Setup and First Web Page",
            "HTML Boilerplate",
            "Headings and Paragraphs",
            "Links and Images",
            "Lists and Tables",
            "HTML Forms",
            "Input Elements",
            "Semantic HTML",
            "Audio and Video",
            "HTML Iframes",
            "HTML Best Practices"
        ]
    },

    css: {
        title: "CSS",
        playlistUrl: "https://youtu.be/Edsxf_NBFrw",
        chapters: [
            "Introduction to CSS",
            "CSS Selectors",
            "Colors and Backgrounds",
            "CSS Borders and Margins",
            "Padding and Box Model",
            "Text and Fonts",
            "Display and Position",
            "Flexbox",
            "CSS Grid",
            "Pseudo Classes and Elements",
            "Transitions and Animations",
            "Media Queries",
            "Responsive Web Design"
        ]
    },

    javascript: {
        title: "JavaScript",
        playlistUrl: "https://www.youtube.com/watch?v=hKB-YGF14SY",
        chapters: [
            "Introduction to JavaScript",
            "Variables and Data Types",
            "Operators",
            "Conditional Statements",
            "Loops",
            "Functions",
            "Arrays",
            "Strings",
            "Objects",
            "DOM Manipulation",
            "JavaScript Events",
            "Local Storage",
            "JSON",
            "JavaScript Projects"
        ]
    }
};

// =====================================
// 6. GET LANGUAGE SECTION ELEMENTS
// =====================================

const languageButtons = document.querySelectorAll(".language-btn");

const selectedLanguageTitle =
    document.getElementById("selectedLanguageTitle");

const chapterList = document.getElementById("chapterList");

const backToLanguages =
    document.getElementById("backToLanguages");

const watchCompleteCourse =
    document.getElementById("watchCompleteCourse");

let activeLanguageKey = "";

// =====================================
// 7. YOUTUBE SEARCH HELPER
// =====================================

function openYouTubeSearch(query) {
    const url =
        "https://www.youtube.com/results?search_query=" +
        encodeURIComponent(query);

    window.open(url, "_blank", "noopener,noreferrer");
}

// =====================================
// 8. SHOW LANGUAGE CHAPTERS
// =====================================

function showLanguageChapters(languageKey) {
    const language = languageData[languageKey];

    if (!language || !chapterList || !selectedLanguageTitle) {
        return;
    }

    activeLanguageKey = languageKey;

    selectedLanguageTitle.textContent = language.title;
    chapterList.replaceChildren();

    language.chapters.forEach(function (chapter, index) {
        const card = document.createElement("div");
        card.className = "chapter-card";

        const info = document.createElement("div");

        const heading = document.createElement("h3");
        heading.textContent = "Chapter " + (index + 1) + ": " + chapter;

        const description = document.createElement("p");
        description.textContent = "Explore lectures for this topic.";

        const button = document.createElement("button");
        button.className = "watch-lecture-btn";
        button.type = "button";
        button.textContent = "Watch on YouTube";

        button.addEventListener("click", function () {
            openYouTubeSearch(
                language.title + " " + chapter + " tutorial"
            );
        });

        info.append(heading, description);
        card.append(info, button);
        chapterList.appendChild(card);
    });

    if (programmingSection) programmingSection.hidden = true;
    if (webDevelopmentSection) webDevelopmentSection.hidden = true;

    if (languageLecturesSection) {
        languageLecturesSection.hidden = false;
    }
}

// =====================================
// 9. LANGUAGE BUTTON EVENTS
// =====================================

languageButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        showLanguageChapters(button.dataset.language);
    });
});

// =====================================
// 10. BACK TO LANGUAGE CATEGORIES
// =====================================

if (backToLanguages) {
    backToLanguages.addEventListener("click", function () {
        if (languageLecturesSection) {
            languageLecturesSection.hidden = true;
        }

        if (selectedCourse === "programming" && programmingSection) {
            programmingSection.hidden = false;
        }

        if (selectedCourse === "web" && webDevelopmentSection) {
            webDevelopmentSection.hidden = false;
        }
    });
}

// =====================================
// 11. SHOW CORRECT COURSE SECTION
// =====================================

if (programmingSection) {
    programmingSection.hidden = selectedCourse !== "programming";
}

if (webDevelopmentSection) {
    webDevelopmentSection.hidden = selectedCourse !== "web";
}

if (languageLecturesSection) {
    languageLecturesSection.hidden = true;
}

// =====================================
// 12. WATCH COMPLETE COURSE
// =====================================

if (watchCompleteCourse) {
    watchCompleteCourse.addEventListener("click", function () {
        const language = languageData[activeLanguageKey];

        if (language && language.playlistUrl) {
            window.open(
                language.playlistUrl,
                "_blank",
                "noopener,noreferrer"
            );
        }
    });
}

// =====================================
// 13. CAMPUS RECRUITMENT TRAINING
// =====================================

const placementTopics = [
    {
        title: "Quantitative Aptitude",
        chapters: [
            "Number System",
            "Percentage",
            "Profit and Loss",
            "Time and Work",
            "Time Speed and Distance",
            "Ratio and Proportion",
            "Simple and Compound Interest"
        ]
    },
    {
        title: "Logical Reasoning",
        chapters: [
            "Number and Letter Series",
            "Coding and Decoding",
            "Blood Relations",
            "Direction Sense",
            "Seating Arrangement",
            "Syllogism",
            "Puzzles"
        ]
    },
    {
        title: "Verbal Ability",
        chapters: [
            "Grammar Basics",
            "Vocabulary",
            "Reading Comprehension",
            "Sentence Correction",
            "Para Jumbles"
        ]
    },
    {
        title: "Communication and Interview",
        chapters: [
            "Self Introduction",
            "Group Discussion",
            "Interview Preparation",
            "Resume Preparation",
            "HR Interview Questions",
            "Technical Interview Preparation"
        ]
    }
];

function createPlacementSection() {
    const main = document.querySelector(".course-details-content");

    if (!main || selectedCourse !== "placement") return;

    const section = document.createElement("section");
    section.className = "course-learning-section";
    section.id = "placementSection";

    const heading = document.createElement("div");
    heading.className = "section-heading";

    const title = document.createElement("h2");
    title.textContent = "Placement Preparation";

    const description = document.createElement("p");
    description.textContent =
        "Choose a topic and explore related learning lectures.";

    heading.append(title, description);
    section.appendChild(heading);

    const grid = document.createElement("div");
    grid.className = "language-grid";

    placementTopics.forEach(function (topic) {
        const card = document.createElement("div");
        card.className = "language-card";

        const topicTitle = document.createElement("h3");
        topicTitle.textContent = topic.title;

        const topicDescription = document.createElement("p");
        topicDescription.textContent =
            topic.chapters.length + " topics available";

        const button = document.createElement("button");
        button.className = "language-btn";
        button.type = "button";
        button.textContent = "Explore Topics";

        button.addEventListener("click", function () {
            showPlacementTopics(topic);
        });

        card.append(topicTitle, topicDescription, button);
        grid.appendChild(card);
    });

    section.appendChild(grid);
    main.appendChild(section);
}

function showPlacementTopics(topic) {
    const main = document.querySelector(".course-details-content");
    if (!main) return;

    let lectureSection = document.getElementById("placementLecturesSection");

    if (!lectureSection) {
        lectureSection = document.createElement("section");
        lectureSection.id = "placementLecturesSection";
        lectureSection.className = "language-lectures-section";
        main.appendChild(lectureSection);
    }

    lectureSection.replaceChildren();

    const backButton = document.createElement("button");
    backButton.className = "back-language-btn";
    backButton.type = "button";
    backButton.textContent = "← Back to Placement Topics";

    backButton.addEventListener("click", function () {
        lectureSection.hidden = true;
        document.getElementById("placementSection").hidden = false;
    });

    const title = document.createElement("h2");
    title.textContent = topic.title;

    const list = document.createElement("div");
    list.className = "chapter-list";

    topic.chapters.forEach(function (chapter, index) {
        const card = document.createElement("div");
        card.className = "chapter-card";

        const heading = document.createElement("h3");
        heading.textContent = "Topic " + (index + 1) + ": " + chapter;

        const button = document.createElement("button");
        button.className = "watch-lecture-btn";
        button.type = "button";
        button.textContent = "Watch on YouTube";

        button.addEventListener("click", function () {
            openYouTubeSearch(
                chapter + " placement preparation tutorial"
            );
        });

        card.append(heading, button);
        list.appendChild(card);
    });

    lectureSection.append(backButton, title, list);
    lectureSection.hidden = false;

    document.getElementById("placementSection").hidden = true;
}

createPlacementSection();

console.log("LearnHub Course Details Initialized!");
