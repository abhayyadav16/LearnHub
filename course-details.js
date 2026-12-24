
/* =====================================
   LEARNHUB - COURSE DETAILS
===================================== */

// =====================================
// 1. COURSE INFORMATION
// =====================================

const coursesData = {

    programming: {
        title: "Programming Languages",
        description:
            "Learn programming fundamentals, understand logic building and develop problem-solving skills using popular programming languages."
    },

    web: {
        title: "Web Development",
        description:
            "Learn HTML, CSS and JavaScript to design, develop and build modern responsive websites."
    },

    core: {
        title: "Computer Science Fundamentals",
        description:
            "Study important computer science subjects including Data Structures, DBMS, Operating Systems and Computer Networks."
    },

    placement: {
        title: "Campus Recruitment Training",
        description:
            "Prepare for campus placements with aptitude, logical reasoning, communication skills and interview preparation."
    }

};


// =====================================
// 2. GET SELECTED COURSE FROM URL
// =====================================

const urlParams = new URLSearchParams(window.location.search);

const selectedCourse = urlParams.get("course");


// =====================================
// 3. GET HTML ELEMENTS
// =====================================

const courseTitle = document.getElementById("courseTitle");

const courseDescription =
    document.getElementById("courseDescription");


// =====================================
// 4. DISPLAY COURSE INFORMATION
// =====================================

if (coursesData[selectedCourse]) {

    courseTitle.textContent = coursesData[selectedCourse].title;

    courseDescription.textContent =
        coursesData[selectedCourse].description;

} else {

    courseTitle.textContent = "Course Not Found";

    courseDescription.textContent =
        "Please return to Explore Courses and select a valid course.";

}


// =====================================
// 5. LANGUAGE DATA
// =====================================

const languageData = {

    // ---------- C PROGRAMMING ----------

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

    // ---------- C++ PROGRAMMING ----------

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

    // ---------- JAVA PROGRAMMING ----------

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

    // ---------- PYTHON PROGRAMMING ----------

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

    // =================================
    // WEB DEVELOPMENT
    // =================================

    // ---------- HTML ----------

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

    // ---------- CSS ----------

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

    // ---------- JAVASCRIPT ----------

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
// 6. GET SECTION ELEMENTS
// =====================================

const languageButtons =
    document.querySelectorAll(".language-btn");

const languageSection =
    document.getElementById("programmingSection");

const webDevelopmentSection =
    document.getElementById("webDevelopmentSection");

const lectureSection =
    document.getElementById("languageLecturesSection");

const selectedLanguageTitle =
    document.getElementById("selectedLanguageTitle");

const chapterList =
    document.getElementById("chapterList");

const backToLanguages =
    document.getElementById("backToLanguages");

const watchCompleteCourse =
    document.getElementById("watchCompleteCourse");

let activeLanguageKey = "";


// =====================================
// 7. SHOW LANGUAGE CHAPTERS
// =====================================

function showLanguageChapters(languageKey) {

    const language = languageData[languageKey];

    if (!language) {
        return;
    }

    activeLanguageKey = languageKey;

    selectedLanguageTitle.textContent = language.title;

    chapterList.innerHTML = "";

    language.chapters.forEach(function (chapter, index) {

        const chapterCard = document.createElement("div");

        chapterCard.className = "chapter-card";

        const chapterInfo = document.createElement("div");

        const chapterHeading = document.createElement("h3");

        chapterHeading.textContent =
            "Chapter " + (index + 1) + ": " + chapter;

        const chapterDescription = document.createElement("p");

        chapterDescription.textContent =
            "Watch YouTube lectures for this topic.";

        const watchButton = document.createElement("button");

        watchButton.className = "watch-lecture-btn";

        watchButton.textContent = "Watch on YouTube";

        watchButton.addEventListener("click", function () {

            const searchQuery =
                language.title + " " + chapter + " tutorial";

            const youtubeURL =
                "https://www.youtube.com/results?search_query=" +
                encodeURIComponent(searchQuery);

            window.open(youtubeURL, "_blank");

        });

        chapterInfo.appendChild(chapterHeading);

        chapterInfo.appendChild(chapterDescription);

        chapterCard.appendChild(chapterInfo);

        chapterCard.appendChild(watchButton);

        chapterList.appendChild(chapterCard);

    });

    // Hide both category sections

    languageSection.hidden = true;

    webDevelopmentSection.hidden = true;

    // Show selected language chapters

    lectureSection.hidden = false;

}


// =====================================
// 8. LANGUAGE BUTTON EVENTS
// =====================================

languageButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const languageKey = button.dataset.language;

        showLanguageChapters(languageKey);

    });

});


// =====================================
// 9. BACK TO CATEGORIES BUTTON
// =====================================

if (backToLanguages) {

    backToLanguages.addEventListener("click", function () {

        lectureSection.hidden = true;

        if (selectedCourse === "programming") {

            languageSection.hidden = false;

        } else if (selectedCourse === "web") {

            webDevelopmentSection.hidden = false;

        }

    });

}


// =====================================
// 10. SHOW CORRECT COURSE SECTION
// =====================================

if (languageSection) {

    languageSection.hidden =
        selectedCourse !== "programming";

}

if (webDevelopmentSection) {

    webDevelopmentSection.hidden =
        selectedCourse !== "web";

}

if (lectureSection) {

    lectureSection.hidden = true;

}


// =====================================
// 11. WATCH COMPLETE COURSE
// =====================================

if (watchCompleteCourse) {

    watchCompleteCourse.addEventListener("click", function () {

        const language = languageData[activeLanguageKey];

        if (language && language.playlistUrl) {

            window.open(language.playlistUrl, "_blank");

        }

    });

}


console.log("LearnHub Course Details Loaded!");
