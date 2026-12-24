/* ==========================================
   LEARNHUB MAIN LAYOUT JAVASCRIPT
========================================== */

const scriptURL = document.currentScript.src;
const folderURL = new URL(".", scriptURL);

/* ==========================================
   AUTHENTICATION PAGE PROTECTION
========================================== */

async function startLayout() {

    const currentFile = window.location.pathname
        .split("/")
        .pop()
        .toLowerCase();

    const protectedPages = [
        "dashboard.html",
        "courses.html",
        "coding.html",
        "ai-tutorial.html",
        "progress.html",
        "completed-lessons.html",
        "profile.html"
    ];

    if (
        protectedPages.includes(currentFile) &&
        sessionStorage.getItem("learnhubIsLoggedIn") !== "true"
    ) {
        window.location.replace("index.html");
        return;
    }

    loadStylesheet(
        "learnhub-layout-css",
        new URL("main-layout.css", folderURL).href
    );

    loadStylesheet(
        "learnhub-fontawesome-css",
        "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
    );

    if (document.getElementById("menuToggle")) {
        initializeNavbar();
        return;
    }

    const navbarRoot = document.getElementById("navbarRoot");

    if (!navbarRoot) {
        console.error("LearnHub: navbarRoot container not found.");
        return;
    }

    try {
        const layoutURL = new URL("main-layout.html", folderURL);
        const response = await fetch(layoutURL.href);

        if (!response.ok) {
            throw new Error("main-layout.html could not be loaded.");
        }

        const htmlText = await response.text();
        const parser = new DOMParser();
        const layoutDocument = parser.parseFromString(
            htmlText,
            "text/html"
        );

        navbarRoot.innerHTML = layoutDocument.body.innerHTML;

        initializeNavbar();

    } catch (error) {
        console.error("LearnHub Layout Error:", error);
        navbarRoot.textContent = "Navigation could not be loaded.";
    }
}

/* ==========================================
   LOAD CSS
========================================== */

function loadStylesheet(id, href) {

    if (document.getElementById(id)) return;

    const link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    link.href = href;

    document.head.appendChild(link);
}

/* ==========================================
   LOAD SAVED STUDENT PROFILE
========================================== */

function loadStudentProfile() {

    let savedData = {};

    try {
        savedData = JSON.parse(
            localStorage.getItem("learnhubStudentProfile") || "{}"
        );

    } catch (error) {
        console.error("Unable to load student profile:", error);
    }

    const sidebarName = document.getElementById("sidebarStudentName");
    const sidebarEnrollment = document.getElementById("sidebarEnrollment");
    const sidebarPhoto = document.getElementById("sidebarStudentPhoto");
    const navbarPhoto = document.getElementById("navbarStudentPhoto");

    if (sidebarName && savedData.fullName) {
        sidebarName.textContent = savedData.fullName;
    }

    if (sidebarEnrollment && savedData.enrollment) {
        sidebarEnrollment.textContent = savedData.enrollment;
    }

    const photo = savedData.photo ||
        "https://placehold.co/100x100?text=User";

    if (sidebarPhoto) sidebarPhoto.src = photo;
    if (navbarPhoto) navbarPhoto.src = photo;
}

/* ==========================================
   INITIALIZE NAVBAR
========================================== */

function initializeNavbar() {

    const sidebar = document.getElementById("learnhubSidebar");
    const menuToggle = document.getElementById("menuToggle");
    const overlay = document.getElementById("sidebarOverlay");
    const searchInput = document.getElementById("sidebarSearch");
    const sidebarLinks = document.querySelectorAll(".sidebar-link");
    const signOutButton = document.getElementById("sidebarSignOut");
    const pageTitle = document.getElementById("navbarPageTitle");

    if (!sidebar || !menuToggle || !overlay) {
        console.error("LearnHub: Required navbar elements missing.");
        return;
    }

    loadStudentProfile();

    /* OPEN SIDEBAR */

    function openSidebar() {

        sidebar.classList.add("open");
        document.body.classList.add("sidebar-open");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Close navigation");

        if (window.innerWidth <= 700) {
            overlay.classList.add("show");
        }
    }

    /* CLOSE SIDEBAR */

    function closeSidebar() {

        sidebar.classList.remove("open");
        document.body.classList.remove("sidebar-open");
        overlay.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
    }

    /* SIDEBAR TOGGLE */

    menuToggle.addEventListener("click", function () {

        if (sidebar.classList.contains("open")) {
            closeSidebar();
        } else {
            openSidebar();
        }
    });

    overlay.addEventListener("click", closeSidebar);

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeSidebar();
        }
    });

    /* CURRENT PAGE */

    const currentFile = window.location.pathname
        .split("/")
        .pop()
        .toLowerCase();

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

    const currentPage = pageMap[currentFile];

    sidebarLinks.forEach(function (link) {

        if (link.dataset.page === currentPage) {

            link.classList.add("active");
            link.setAttribute("aria-current", "page");

        } else {

            link.classList.remove("active");
            link.removeAttribute("aria-current");
        }

        link.addEventListener("click", closeSidebar);
    });

    if (pageTitle) {
        pageTitle.textContent = titleMap[currentPage] || "LearnHub";
    }

    /* SIDEBAR SEARCH */

    if (searchInput) {

        searchInput.addEventListener("input", function () {

            const value = searchInput.value.trim().toLowerCase();

            sidebarLinks.forEach(function (link) {

                const matched = link.textContent
                    .trim()
                    .toLowerCase()
                    .includes(value);

                link.classList.toggle("search-hidden", !matched);
            });
        });
    }

    /* ==========================================
       SIGN OUT
    ========================================== */

    if (signOutButton) {

        signOutButton.addEventListener("click", function () {

            const confirmLogout = window.confirm(
                "Are you sure you want to sign out?"
            );

            if (confirmLogout) {

                sessionStorage.removeItem("learnhubIsLoggedIn");

                window.location.replace("index.html");
            }
        });
    }

    /* RESPONSIVE SIDEBAR */

    window.addEventListener("resize", function () {

        if (window.innerWidth > 700) {
            overlay.classList.remove("show");

        } else if (sidebar.classList.contains("open")) {
            overlay.classList.add("show");
        }
    });

    console.log("LearnHub Main Layout Initialized!");
}

/* ==========================================
   START LAYOUT
========================================== */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        startLayout,
        { once: true }
    );

} else {

    startLayout();
}