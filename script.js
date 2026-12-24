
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

const signupPassword = document.getElementById("signupPassword");
const confirmPassword = document.getElementById("confirmPassword");

const loginEmail = document.getElementById("loginEmail");
const loginPassword = document.getElementById("loginPassword");
const rememberMe = document.getElementById("rememberMe");


// 2. TEMPORARY DEMO ACCOUNT

// Account remains available only while this page stays open.
// Real authentication requires a backend.

let demoAccount = null;


// 3. SHOW MESSAGE

function showMessage(message, type = "") {

    authMessage.textContent = message;
    authMessage.className = "auth-message";

    if (type) {
        authMessage.classList.add(type);
    }
}


// 4. CLEAR MESSAGE

function clearMessage() {
    showMessage("");
}


// 5. SWITCH TO SIGNUP FORM

function showSignupForm() {

    loginForm.hidden = true;
    signupForm.hidden = false;

    signupBtn.classList.add("active");
    loginBtn.classList.remove("active");

    clearMessage();
}


// 6. SWITCH TO LOGIN FORM

function showLoginForm() {

    signupForm.hidden = true;
    loginForm.hidden = false;

    loginBtn.classList.add("active");
    signupBtn.classList.remove("active");

    clearMessage();
}


// 7. SIGNUP BUTTON

signupBtn.addEventListener("click", function () {

    if (!signupForm.hidden) {

        signupForm.requestSubmit();
        return;

    }

    showSignupForm();

});


// 8. LOGIN BUTTON

loginBtn.addEventListener("click", function () {

    if (!loginForm.hidden) {

        loginForm.requestSubmit();
        return;

    }

    showLoginForm();

});


// 9. SIGNUP FORM VALIDATION

signupForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = signupPassword.value;
    const confirm = confirmPassword.value;


    if (!name || !email || !password || !confirm) {

        showMessage("Please fill in all fields.", "error");
        return;

    }


    if (password.length < 8) {

        showMessage(
            "Password must contain at least 8 characters.",
            "error"
        );

        return;

    }


    if (password !== confirm) {

        showMessage(
            "Password and Confirm Password do not match.",
            "error"
        );

        return;

    }


    // PREVENT DUPLICATE ACCOUNT

    if (demoAccount && demoAccount.email === email) {

        showMessage(
            "An account with this email already exists.",
            "error"
        );

        return;

    }


    // CREATE TEMPORARY DEMO ACCOUNT

   demoAccount = {
    name: name,
    email: email,
    password: password
};




    showMessage(
        "Account created for this demo! Please login.",
        "success"
    );


    signupForm.reset();


    setTimeout(function () {

        showLoginForm();

        loginEmail.value = email;

    }, 1200);

});


// 10. LOGIN FORM

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = loginEmail.value.trim();
    const password = loginPassword.value;


    if (!email || !password) {

        showMessage(
            "Please enter your email and password.",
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
        email === demoAccount.email &&
        password === demoAccount.password
    ) {

        // CREATE LOGIN SESSION

        try {

            sessionStorage.setItem(
                "learnhubIsLoggedIn",
                "true"
            );

            // REMEMBER EMAIL ONLY

if (rememberMe && rememberMe.checked) {

    localStorage.setItem(
        "learnhubRememberedEmail",
        email
    );

} else {

    localStorage.removeItem("learnhubRememberedEmail");

}


            // SAVE BASIC STUDENT PROFILE
            // Preserve other existing profile fields.

            const savedProfile = JSON.parse(
                localStorage.getItem("learnhubStudentProfile") || "{}"
            );

            savedProfile.fullName = demoAccount.name;
            savedProfile.email = demoAccount.email;

            localStorage.setItem(
                "learnhubStudentProfile",
                JSON.stringify(savedProfile)
            );


            showMessage(
                "Login successful! Redirecting to Dashboard...",
                "success"
            );


            setTimeout(function () {

                window.location.href = "dashboard.html";

            }, 800);

        } catch (error) {

            console.error("Login session error:", error);

            showMessage(
                "Unable to create login session. Please try again.",
                "error"
            );

        }

    } else {

        showMessage(
            "Invalid email or password.",
            "error"
        );

    }

});


// 11. PASSWORD CONFIRMATION CHECK

confirmPassword.addEventListener("input", function () {

    if (
        confirmPassword.value &&
        signupPassword.value !== confirmPassword.value
    ) {

        confirmPassword.setCustomValidity(
            "Passwords do not match."
        );

    } else {

        confirmPassword.setCustomValidity("");

    }

});


signupPassword.addEventListener("input", function () {

    confirmPassword.setCustomValidity("");

});


// 12. FORGOT PASSWORD

document.getElementById("forgotPassword")
    .addEventListener("click", function (event) {

        event.preventDefault();

        showMessage(
            "Password recovery will be available after backend integration.",
            "error"
        );

    });


// 13. THEME TOGGLE

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-theme");

    const darkMode = document.body.classList.contains("dark-theme");

    themeToggle.textContent = darkMode ? "☀️" : "🌙";

});


// 14. SOCIAL LOGIN BUTTONS

const socialButtons = document.querySelectorAll(".social-btn");

socialButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const provider = button.dataset.provider;

        showMessage(
            provider + " login will be connected later.",
            "error"
        );

    });

});

// =====================================
// 15. REMEMBER ME - SAVE EMAIL ONLY
// =====================================

const savedEmail = localStorage.getItem("learnhubRememberedEmail");

if (savedEmail && loginEmail) {

    loginEmail.value = savedEmail;

    if (rememberMe) {
        rememberMe.checked = true;
    }

}

if (rememberMe) {

    rememberMe.addEventListener("change", function () {

        if (!rememberMe.checked) {

            localStorage.removeItem("learnhubRememberedEmail");

        }

    });

}

// 15. INITIAL PAGE SETUP

loginBtn.classList.add("active");

loginForm.hidden = false;
signupForm.hidden = true;

console.log("LearnHub Login & Signup Page Loaded Successfully!");
