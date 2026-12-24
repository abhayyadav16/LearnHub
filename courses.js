
/* =====================================
   LEARNHUB - COURSES PAGE JAVASCRIPT
===================================== */

// SEARCH COURSES

const courseSearch = document.getElementById("courseSearch");

const courseCards = document.querySelectorAll(".course-card");

const categoryButtons = document.querySelectorAll(".category-btn");

let selectedCategory = "all";


// FILTER COURSES FUNCTION

function filterCourses() {

    const searchValue = courseSearch.value
        .trim()
        .toLowerCase();

    courseCards.forEach(function (card) {

        const courseName = card.textContent.toLowerCase();

        const cardCategory = card.dataset.category;

        const matchesSearch = courseName.includes(searchValue);

        const matchesCategory =
            selectedCategory === "all" ||
            cardCategory === selectedCategory;

        if (matchesSearch && matchesCategory) {

            card.style.display = "";

        } else {

            card.style.display = "none";

        }

    });

}


// SEARCH INPUT EVENT

if (courseSearch) {

    courseSearch.addEventListener("input", filterCourses);

}


// CATEGORY BUTTON EVENTS

categoryButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        categoryButtons.forEach(function (btn) {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        filterCourses();

    });

});


console.log("LearnHub Courses Filter Initialized!");
// =====================================
// VIEW COURSE BUTTONS
// =====================================

const viewCourseButtons =
    document.querySelectorAll(".view-course-btn");

viewCourseButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const courseKey = button.dataset.course;

        window.location.href =
            `course-details.html?course=${encodeURIComponent(courseKey)}`;

    });

});