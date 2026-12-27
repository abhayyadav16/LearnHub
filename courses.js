
/* =====================================
   LEARNHUB - COURSES PAGE JAVASCRIPT
===================================== */

"use strict";

// =====================================
// 1. GET HTML ELEMENTS
// =====================================

const courseSearch = document.getElementById("courseSearch");

const courseCards = document.querySelectorAll(".course-card");

const categoryButtons = document.querySelectorAll(".category-btn");

const viewCourseButtons = document.querySelectorAll(".view-course-btn");

let selectedCategory = "all";


// =====================================
// 2. FILTER COURSES FUNCTION
// =====================================

function filterCourses() {

    const searchValue = courseSearch
        ? courseSearch.value.trim().toLowerCase()
        : "";

    courseCards.forEach(function (card) {

        const courseName = card.textContent.toLowerCase();

        const cardCategory = card.dataset.category || "";

        const matchesSearch = courseName.includes(searchValue);

        const matchesCategory =
            selectedCategory === "all" ||
            cardCategory === selectedCategory;

        card.hidden = !(matchesSearch && matchesCategory);

    });

}


// =====================================
// 3. SEARCH INPUT EVENT
// =====================================

if (courseSearch) {

    courseSearch.addEventListener("input", filterCourses);

}


// =====================================
// 4. CATEGORY BUTTON EVENTS
// =====================================

categoryButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Remove active class from all buttons
        categoryButtons.forEach(function (btn) {

            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false");

        });

        // Activate selected button
        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        // Update selected category
        selectedCategory = button.dataset.category || "all";

        // Apply filters
        filterCourses();

    });

});


// =====================================
// 5. VIEW COURSE BUTTONS
// =====================================

viewCourseButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const courseKey = button.dataset.course;

        // Check course key
        if (!courseKey) {

            console.error("Course key is missing!");

            return;

        }

        // Open course details page
        window.location.href =
            `course-details.html?course=${encodeURIComponent(courseKey)}`;

    });

});


// =====================================
// 6. INITIALIZE COURSES PAGE
// =====================================

// Set default active category
const activeCategoryButton = document.querySelector(
    '.category-btn[data-category="all"]'
);

if (activeCategoryButton) {

    activeCategoryButton.classList.add("active");
    activeCategoryButton.setAttribute("aria-pressed", "true");

}

// Apply initial filtering
filterCourses();

console.log("LearnHub Courses Page Initialized!");
