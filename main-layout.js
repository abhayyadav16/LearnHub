
/* ==========================================
   LEARNHUB MAIN LAYOUT JAVASCRIPT
========================================== */

"use strict";

// =====================================
// 1. SCRIPT PATH CONFIGURATION
// =====================================

const currentScript = document.currentScript;

const scriptURL = currentScript
    ? currentScript.src
    : window.location.href;

const folderURL = new URL(".", scriptURL);


// =====================================
// 2. AUTHENTICATION PAGE PROTECTION
// =====================================

async function startLayout() {

    const currentFile = window.location.pathname
        .split("/")
        .pop()
        .toLowerCase();

    const protectedPages = [
        "dashboard.html",
        "courses.html",
        "streak.html",
        "coding.html",
        "ai-tutorial.html",
        "progress.html",
        "completed-lessons.html",
        "profile.html"
    ];

    // Protect pages that require login.
    if (
        protectedPages.includes(currentFile) &&
        sessionStorage.getItem("learnhubIsLoggedIn") !== "true"
    ) {
        window.location.replace(
            new URL("index.html", folderURL).href
        );

        return;
    }

    // Load CSS files.
    loadStylesheet(
        "learnhub-layout-css",
        new URL("main-layout.css", folderURL).href
    );

    loadStylesheet(
        "learnhub-fontawesome-css",
        "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
    );

    // Check whether navbar already exists.
    if (document.getElementById("menuToggle")) {

        initializeNavbar();

        return;
    }

    const navbarRoot = document.getElementById("navbarRoot");

    if (!navbarRoot) {

        console.error(
            "LearnHub: navbarRoot container not found."
        );

        return;
    }

    try {

        const layoutURL = new URL(
            "main-layout.html",
            folderURL
        );

        const response = await fetch(layoutURL.href);

        if (!response.ok) {
            throw new Error(
                "main-layout.html could not be loaded."
            );
        }

        const htmlText = await response.text();

        const parser = new DOMParser();

        const layoutDocument = parser.parseFromString(
            htmlText,
            "text/html"
        );

        navbarRoot.innerHTML =
            layoutDocument.body.innerHTML;

        initializeNavbar();

    } catch (error) {

        console.error(
            "LearnHub Layout Error:",
            error
        );

        navbarRoot.textContent =
            "Navigation could not be loaded.";
    }
}


// =====================================
// 3. LOAD CSS
// =====================================

function loadStylesheet(id, href) {

    if (document.getElementById(id)) {
        return;
    }

    const link = document.createElement("link");

    link.id = id;
    link.rel = "stylesheet";
    link.href = href;

    document.head.appendChild(link);
}


// =====================================
// 4. LOAD SAVED STUDENT PROFILE
// =====================================

function loadStudentProfile() {

    let savedData = {};

    try {

        savedData = JSON.parse(
            localStorage.getItem("learnhubStudentProfile") || "{}"
        );

        if (
            !savedData ||
            typeof savedData !== "object" ||
            Array.isArray(savedData)
        ) {
            savedData = {};
        }

    } catch (error) {

        console.error(
            "Unable to load student profile:",
            error
        );
    }

    const sidebarName = document.getElementById(
        "sidebarStudentName"
    );

    const sidebarEnrollment = document.getElementById(
        "sidebarEnrollment"
    );

    const sidebarPhoto = document.getElementById(
        "sidebarStudentPhoto"
    );

    const navbarPhoto = document.getElementById(
        "navbarStudentPhoto"
    );

    // Student name.
    if (sidebarName) {

        sidebarName.textContent =
            savedData.fullName || "Student Name";
    }

    // Enrollment number.
    if (sidebarEnrollment) {

        sidebarEnrollment.textContent =
            savedData.enrollment || "Enrollment Number";
    }

    // Student photo.
    const defaultPhoto =
        "https://placehold.co/100x100?text=User";

    const photo = savedData.photo || defaultPhoto;

    [sidebarPhoto, navbarPhoto].forEach(function (image) {

        if (!image) return;

        image.onerror = function () {

            this.onerror = null;
            this.src = defaultPhoto;
        };

        image.src = photo;
    });
}


// =====================================
// 5. INITIALIZE NAVBAR
// =====================================

function initializeNavbar() {

    const sidebar = document.getElementById(
        "learnhubSidebar"
    );

    const menuToggle = document.getElementById(
        "menuToggle"
    );

    const overlay = document.getElementById(
        "sidebarOverlay"
    );

    const searchInput = document.getElementById(
        "sidebarSearch"
    );

    const sidebarLinks = document.querySelectorAll(
        ".sidebar-link"
    );

    const signOutButton = document.getElementById(
        "sidebarSignOut"
    );

    const pageTitle = document.getElementById(
        "navbarPageTitle"
    );

    if (!sidebar || !menuToggle || !overlay) {

        console.error(
            "LearnHub: Required navbar elements missing."
        );

        return;
    }

    // Always refresh student information.
    loadStudentProfile();

    // Prevent duplicate event listeners.
    if (sidebar.dataset.initialized === "true") {
        return;
    }

    sidebar.dataset.initialized = "true";

    // Accessibility defaults.
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");


    // =====================================
    // 6. OPEN SIDEBAR
    // =====================================

    function openSidebar() {

        sidebar.classList.add("open");

        document.body.classList.add("sidebar-open");

        menuToggle.setAttribute(
            "aria-expanded",
            "true"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Close navigation"
        );

        if (window.innerWidth <= 700) {
            overlay.classList.add("show");
        }
    }


    // =====================================
    // 7. CLOSE SIDEBAR
    // =====================================

    function closeSidebar() {

        sidebar.classList.remove("open");

        document.body.classList.remove("sidebar-open");

        overlay.classList.remove("show");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation"
        );
    }


    // =====================================
    // 8. SIDEBAR TOGGLE
    // =====================================

    menuToggle.addEventListener("click", function () {

        if (sidebar.classList.contains("open")) {

            closeSidebar();

        } else {

            openSidebar();
        }
    });

    overlay.addEventListener(
        "click",
        closeSidebar
    );


    // =====================================
    // 9. KEYBOARD SUPPORT
    // =====================================

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeSidebar();
        }
    });


    
// =====================================
// 10. CURRENT PAGE DETECTION
// =====================================

const pageMap = {

    "dashboard.html": "dashboard",
    "courses.html": "courses",
    "streak.html": "streak",
    "coding.html": "coding",
    "ai-tutorial.html": "ai-tutorial",
    "progress.html": "progress",
    "completed-lessons.html": "completed-lessons",
    "profile.html": "profile"
};

const titleMap = {

    dashboard: "Dashboard",
    courses: "My Courses",
    streak: "Daily Learning Streak",
    coding: "Coding Practice",
    "ai-tutorial": "AI Tutorial",
    progress: "My Progress",
    "completed-lessons": "Completed Lessons",
    profile: "Student Profile"
};


// =====================================
// 11. UPDATE ACTIVE PAGE
// =====================================

function updateCurrentPage() {

    const currentFile = window.location.pathname
        .split("/")
        .pop()
        .toLowerCase();

    // Detect Daily Learning Streak section.
   
const currentPage = pageMap[currentFile];

    sidebarLinks.forEach(function (link) {

        if (link.dataset.page === currentPage) {

            link.classList.add("active");

            link.setAttribute(
                "aria-current",
                "page"
            );

        } else {

            link.classList.remove("active");

            link.removeAttribute("aria-current");
        }
    });

    if (pageTitle) {

        pageTitle.textContent =
            titleMap[currentPage] || "LearnHub";
    }
}

updateCurrentPage();

// Update active link when URL hash changes.



// =====================================
// 12. SIDEBAR LINK EVENTS
// =====================================

const unavailablePages = [
    "coding.html",
    "ai-tutorial.html",
    "progress.html",
    "completed-lessons.html"
];

sidebarLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetFile = new URL(
            link.href,
            window.location.href
        ).pathname.split("/").pop().toLowerCase();

        if (unavailablePages.includes(targetFile)) {

            event.preventDefault();

            closeSidebar();

            alert("This page is coming soon!");

            return;
        }

        closeSidebar();
    });
});


    // =====================================
    // 13. SIDEBAR SEARCH
    // =====================================

    if (searchInput) {

        searchInput.addEventListener("input", function () {

            const value = searchInput.value
                .trim()
                .toLowerCase();

            sidebarLinks.forEach(function (link) {

                const linkText = link.textContent
                    .trim()
                    .toLowerCase();

                const matched = linkText.includes(value);

                link.classList.toggle(
                    "search-hidden",
                    !matched
                );
            });
        });
    }


    // =====================================
    // 14. SIGN OUT
    // =====================================

    if (signOutButton) {

        signOutButton.addEventListener(
            "click",
            function () {

                const confirmLogout = window.confirm(
                    "Are you sure you want to sign out?"
                );

                if (!confirmLogout) {
                    return;
                }

                // Clear login session.
                sessionStorage.removeItem(
                    "learnhubIsLoggedIn"
                );

                // Return to login page.
                window.location.replace(
                    new URL("index.html", folderURL).href
                );
            }
        );
    }


    // =====================================
    // 15. RESPONSIVE SIDEBAR
    // =====================================

    window.addEventListener("resize", function () {

        if (window.innerWidth > 700) {

            overlay.classList.remove("show");

        } else if (sidebar.classList.contains("open")) {

            overlay.classList.add("show");

        } else {

            overlay.classList.remove("show");
        }
    });


    console.log(
        "LearnHub Main Layout Initialized Successfully!"
    );
}


// =====================================
// 16. START LAYOUT
// =====================================

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        startLayout,
        { once: true }
    );

} else {

    startLayout();
}
