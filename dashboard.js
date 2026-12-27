"use strict";

document.addEventListener("DOMContentLoaded", function () {

    const PROFILE_KEY = "learnhubStudentProfile";

    const coursesContainer = document.getElementById("dashboardCourses");
    const semesterSubtitle = document.getElementById("semesterSubtitle");
    const welcomeStudentName = document.getElementById("welcomeStudentName");

    // Read saved student profile.
    function getStudentProfile() {
        try {
            const data = JSON.parse(
                localStorage.getItem(PROFILE_KEY) || "{}"
            );

            return data && typeof data === "object" && !Array.isArray(data)
                ? data
                : {};

        } catch (error) {
            console.error("Unable to read student profile:", error);
            return {};
        }
    }

    // Convert values such as "3rd Semester" into 3.
    function getSemesterNumber(value) {
        const match = String(value || "").match(/[1-8]/);
        return match ? Number(match[0]) : null;
    }

    // Load semester subjects from fundamentals.js.
    function getSemesterSubjects(semester) {

        const semesterData = window.learnHubSemesterData;

        if (!semesterData || !semesterData[semester]) {
            return [];
        }

        return semesterData[semester];
    }

    // Create a course card safely.
    function createCourseCard(subject, semester) {

        const card = document.createElement("article");
        card.className = "dashboard-course-card";

        const icon = document.createElement("div");
        icon.className = "course-card-icon";
        icon.textContent = "📘";

        const heading = document.createElement("h3");
        heading.textContent = subject;

        const description = document.createElement("p");
        description.textContent =
            "Explore this subject and find its learning resources.";

        const link = document.createElement("a");
        link.className = "course-card-link";
        link.textContent = "Explore Subject →";

        const params = new URLSearchParams({
            course: "core",
            semester: String(semester),
            subject: subject
        });

        link.href = "course-details.html?" + params.toString();

        card.append(icon, heading, description, link);

        return card;
    }

    // Render dashboard.
    function renderDashboard() {

        const profile = getStudentProfile();

        const fullName = String(profile.fullName || "").trim();

        if (welcomeStudentName) {
            welcomeStudentName.textContent =
                fullName ? fullName.split(/\s+/)[0] : "Student";
        }

        if (!coursesContainer) return;

        const semester = getSemesterNumber(profile.semester);

        coursesContainer.replaceChildren();

        if (!semester) {

            if (semesterSubtitle) {
                semesterSubtitle.textContent =
                    "Select your semester in Student Profile to see your subjects.";
            }

            const message = document.createElement("p");
            message.className = "empty-course-message";
            message.textContent =
                "Your semester is not selected yet. Open Student Profile and select your current semester.";

            coursesContainer.appendChild(message);
            return;
        }

        const subjects = getSemesterSubjects(semester);

        if (semesterSubtitle) {
            semesterSubtitle.textContent =
                "Showing subjects for Semester " + semester + ".";
        }

        if (!subjects.length) {

            const message = document.createElement("p");
            message.className = "empty-course-message";
            message.textContent =
                "Subjects for this semester are currently unavailable.";

            coursesContainer.appendChild(message);
            return;
        }

        subjects.forEach(function (subject) {
            coursesContainer.appendChild(
                createCourseCard(subject, semester)
            );
        });
    }

    renderDashboard();

    // Refresh if profile is changed in another tab.
    window.addEventListener("storage", function (event) {
        if (event.key === PROFILE_KEY) {
            renderDashboard();
        }
    });

    console.log("LearnHub Dashboard Initialized Successfully!");

});