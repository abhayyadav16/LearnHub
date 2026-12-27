
// =====================================
// LEARNHUB - LOGIN & SIGNUP
// =====================================

// 1. GET HTML ELEMENTS
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

const signupBtn = document.getElementById("signupBtn");
const loginBtn = document.getElementById("loginBtn");

const themeToggle = document.getElementById("themeToggle");
const authMessage = document.getElementById("authMessage");

const signupName = document.getElementById("signupName");
const signupEmail = document.getElementById("signupEmail");
const signupPassword = document.getElementById("signupPassword");
const confirmPassword = document.getElementById("confirmPassword");

const loginEmail = document.getElementById("loginEmail");
const loginPassword = document.getElementById("loginPassword");
const rememberMe = document.getElementById("rememberMe");
const forgotPassword = document.getElementById("forgotPassword");

// 2. TEMPORARY DEMO ACCOUNT
// Account exists only while this page remains open.
// Real authentication requires a backend.
let demoAccount = null;

// 3. SAFE STORAGE HELPERS
function readLocalStorage(key, fallback = null) {
    try {
        const value = localStorage.getItem(key);
        return value === null ? fallback : value;
    } catch (error) {
        console.warn("Local storage read failed:", error);
        return fallback;
    }
}

function writeLocalStorage(key, value) {
    try {
        localStorage.setItem(key, value);
        return true;
    } catch (error) {
        console.warn("Local storage write failed:", error);
        return false;
    }
}

function removeLocalStorage(key) {
    try {
        localStorage.removeItem(key);
    } catch (error) {
        console.warn("Local storage remove failed:", error);
    }
}

// 4. SHOW AND CLEAR MESSAGES
function showMessage(message, type = "") {
    if (!authMessage) return;

    authMessage.textContent = message;
    authMessage.className = "auth-message";

    if (type) {
        authMessage.classList.add(type);
    }
}

function clearMessage() {
    showMessage("");
}

// 5. FORM SWITCHING
function showSignupForm() {
    if (!loginForm || !signupForm) return;

    loginForm.hidden = true;
    signupForm.hidden = false;

    signupBtn?.classList.add("active");
    loginBtn?.classList.remove("active");

    clearMessage();
}

function showLoginForm() {
    if (!loginForm || !signupForm) return;

    signupForm.hidden = true;
    loginForm.hidden = false;

    loginBtn?.classList.add("active");
    signupBtn?.classList.remove("active");

    clearMessage();
}

function submitForm(form) {
    if (!form) return;

    if (typeof form.requestSubmit === "function") {
        form.requestSubmit();
        return;
    }

    const submitButton = form.querySelector('[type="submit"]');

    if (submitButton) {
        submitButton.click();
    } else {
        showMessage(
            "Unable to submit this form in your browser.",
            "error"
        );
    }
}

// 6. LOGIN / SIGNUP BUTTONS
if (signupBtn) {
    signupBtn.addEventListener("click", function () {
        if (signupForm && !signupForm.hidden) {
            submitForm(signupForm);
        } else {
            showSignupForm();
        }
    });
}

if (loginBtn) {
    loginBtn.addEventListener("click", function () {
        if (loginForm && !loginForm.hidden) {
            submitForm(loginForm);
        } else {
            showLoginForm();
        }
    });
}

// 7. PASSWORD CONFIRMATION
function validatePasswordConfirmation() {
    if (!signupPassword || !confirmPassword) return true;

    const mismatch =
        Boolean(confirmPassword.value) &&
        signupPassword.value !== confirmPassword.value;

    confirmPassword.setCustomValidity(
        mismatch ? "Passwords do not match." : ""
    );

    return !mismatch;
}

if (confirmPassword) {
    confirmPassword.addEventListener(
        "input",
        validatePasswordConfirmation
    );
}

if (signupPassword) {
    signupPassword.addEventListener(
        "input",
        validatePasswordConfirmation
    );
}

// 8. SIGNUP FORM
if (signupForm) {
    signupForm.addEventListener("submit", function (event) {
        event.preventDefault();
        clearMessage();

        if (
            !signupName ||
            !signupEmail ||
            !signupPassword ||
            !confirmPassword
        ) {
            showMessage(
                "Signup form is missing a required field.",
                "error"
            );
            return;
        }

        const name = signupName.value.trim();
        const email = signupEmail.value.trim().toLowerCase();
        const password = signupPassword.value;
        const confirmation = confirmPassword.value;

        if (!name || !email || !password || !confirmation) {
            showMessage("Please fill in all fields.", "error");
            return;
        }

        if (signupEmail.validity && !signupEmail.validity.valid) {
            showMessage(
                "Please enter a valid email address.",
                "error"
            );
            return;
        }

        if (password.length < 8) {
            showMessage(
                "Password must contain at least 8 characters.",
                "error"
            );
            return;
        }

        if (password !== confirmation) {
            validatePasswordConfirmation();

            showMessage(
                "Password and Confirm Password do not match.",
                "error"
            );
            return;
        }

        if (demoAccount && demoAccount.email === email) {
            showMessage(
                "An account with this email already exists.",
                "error"
            );
            return;
        }

        // Temporary in-memory demo account.
        demoAccount = {
            name,
            email,
            password
        };

        showMessage(
            "Demo account created! Please login.",
            "success"
        );

        signupForm.reset();
        confirmPassword.setCustomValidity("");

        window.setTimeout(function () {
            showLoginForm();

            if (loginEmail) {
                loginEmail.value = email;
            }
        }, 1000);
    });
}

// 9. LOGIN FORM
if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();
        clearMessage();

        if (!loginEmail || !loginPassword) {
            showMessage(
                "Login form is missing a required field.",
                "error"
            );
            return;
        }

        const email = loginEmail.value.trim().toLowerCase();
        const password = loginPassword.value;

        if (!email || !password) {
            showMessage(
                "Please enter your email and password.",
                "error"
            );
            return;
        }

        if (loginEmail.validity && !loginEmail.validity.valid) {
            showMessage(
                "Please enter a valid email address.",
                "error"
            );
            return;
        }

        if (!demoAccount) {
            showMessage(
                "No demo account found. Please create an account first.",
                "error"
            );
            return;
        }

        if (
            email !== demoAccount.email ||
            password !== demoAccount.password
        ) {
            showMessage(
                "Invalid email or password.",
                "error"
            );
            return;
        }

        // SAVE BASIC STUDENT PROFILE
        let savedProfile = {};

        const rawProfile = readLocalStorage(
            "learnhubStudentProfile",
            "{}"
        );

        try {
            const parsedProfile = JSON.parse(rawProfile);

            if (
                parsedProfile &&
                typeof parsedProfile === "object" &&
                !Array.isArray(parsedProfile)
            ) {
                savedProfile = parsedProfile;
            }
        } catch (error) {
            console.warn(
                "Invalid profile data. Creating a new profile.",
                error
            );
        }

        savedProfile.fullName = demoAccount.name;
        savedProfile.email = demoAccount.email;

        writeLocalStorage(
            "learnhubStudentProfile",
            JSON.stringify(savedProfile)
        );

        // REMEMBER EMAIL ONLY
        if (rememberMe && rememberMe.checked) {
            writeLocalStorage(
                "learnhubRememberedEmail",
                email
            );
        } else {
            removeLocalStorage("learnhubRememberedEmail");
        }

        // CREATE LOGIN SESSION
        try {
            sessionStorage.setItem(
                "learnhubIsLoggedIn",
                "true"
            );
        } catch (error) {
            console.error("Session storage error:", error);

            showMessage(
                "Unable to create a login session. Please enable session storage and try again.",
                "error"
            );

            return;
        }

        showMessage(
            "Login successful! Redirecting to Dashboard...",
            "success"
        );

        window.setTimeout(function () {
            window.location.href = "dashboard.html";
        }, 800);
    });
}

// 10. FORGOT PASSWORD
if (forgotPassword) {
    forgotPassword.addEventListener("click", function (event) {
        event.preventDefault();

        showMessage(
            "Password recovery will be available after backend integration.",
            "error"
        );
    });
}

// 11. THEME TOGGLE
function applyTheme(isDark) {
    document.body.classList.toggle("dark-theme", isDark);

    if (themeToggle) {
        themeToggle.textContent = isDark ? "☀️" : "🌙";
    }
}

const savedTheme = readLocalStorage(
    "learnhubAuthTheme",
    "light"
);

applyTheme(savedTheme === "dark");

if (themeToggle) {
    themeToggle.addEventListener("click", function () {
        const isDark =
            !document.body.classList.contains("dark-theme");

        applyTheme(isDark);

        writeLocalStorage(
            "learnhubAuthTheme",
            isDark ? "dark" : "light"
        );
    });
}

// 12. SOCIAL LOGIN PLACEHOLDERS
const socialButtons = document.querySelectorAll(".social-btn");

socialButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const provider = button.dataset.provider || "Social";

        showMessage(
            provider + " login will be connected after backend integration.",
            "error"
        );
    });
});

// 13. REMEMBER ME - EMAIL ONLY
const rememberedEmail = readLocalStorage(
    "learnhubRememberedEmail",
    ""
);

if (rememberedEmail && loginEmail) {
    loginEmail.value = rememberedEmail;

    if (rememberMe) {
        rememberMe.checked = true;
    }
}

if (rememberMe) {
    rememberMe.addEventListener("change", function () {
        if (!rememberMe.checked) {
            removeLocalStorage("learnhubRememberedEmail");
        } else if (loginEmail && loginEmail.value.trim()) {
            writeLocalStorage(
                "learnhubRememberedEmail",
                loginEmail.value.trim().toLowerCase()
            );
        }
    });
}

// 14. INITIAL PAGE SETUP
if (loginForm && signupForm) {
    loginForm.hidden = false;
    signupForm.hidden = true;
}

loginBtn?.classList.add("active");
signupBtn?.classList.remove("active");

console.log(
    "LearnHub Login & Signup Page Loaded Successfully!"
);
