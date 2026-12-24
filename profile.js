
// =====================================
// LEARNHUB - STUDENT PROFILE
// =====================================

// DOM ELEMENTS
const profileForm = document.getElementById("profileForm");
const profilePhoto = document.getElementById("profilePhoto");
const profilePreview = document.getElementById("profilePreview");
const removePhoto = document.getElementById("removePhoto");

// STORAGE
const STORAGE_KEY = "learnhubStudentProfile";

const DEFAULT_PHOTO = "https://placehold.co/100x100?text=User";

// PROFILE FIELDS
const fields = [
    "fullName",
    "email",
    "mobile",
    "college",
    "enrollment",
    "course",
    "branch",
    "admissionYear",
    "currentYear",
    "semester"
];

let currentPhoto = "";


// =====================================
// LOAD SAVED PROFILE
// =====================================

function loadProfile() {

    let savedData = {};

    try {
        savedData = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || "{}"
        );
    } catch (error) {
        console.error("Profile loading error:", error);
    }

    fields.forEach(id => {

        const field = document.getElementById(id);

        if (field && savedData[id] !== undefined) {
            field.value = savedData[id];
        }

    });

    currentPhoto = savedData.photo || "";

    if (profilePreview) {
        profilePreview.src = currentPhoto || DEFAULT_PHOTO;
    }

}


// =====================================
// UPDATE SHARED NAVBAR PROFILE
// =====================================

function updateSharedProfile(profileData) {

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

    if (sidebarName && profileData.fullName) {
        sidebarName.textContent = profileData.fullName;
    }

    if (sidebarEnrollment) {
        sidebarEnrollment.textContent =
            profileData.enrollment || "";
    }

    const photo = profileData.photo || DEFAULT_PHOTO;

    if (sidebarPhoto) {
        sidebarPhoto.src = photo;
    }

    if (navbarPhoto) {
        navbarPhoto.src = photo;
    }

}


// =====================================
// UPLOAD PROFILE PHOTO
// =====================================

if (profilePhoto) {

    profilePhoto.addEventListener("change", function () {

        const file = this.files[0];

        if (!file) return;

        // Check image format
        if (!file.type.startsWith("image/")) {

            alert("Please select a valid image.");

            this.value = "";
            return;

        }

        // Check image size
        if (file.size > 2 * 1024 * 1024) {

            alert("Image size must be less than 2 MB.");

            this.value = "";
            return;

        }

        const reader = new FileReader();

        reader.onload = function (event) {

            currentPhoto = event.target.result;

            if (profilePreview) {
                profilePreview.src = currentPhoto;
            }

        };

        reader.onerror = function () {
            alert("Unable to load image. Please try again.");
        };

        reader.readAsDataURL(file);

    });

}


// =====================================
// REMOVE PROFILE PHOTO
// =====================================

if (removePhoto) {

    removePhoto.addEventListener("click", function (event) {

        event.preventDefault();

        // Remove selected photo from current form
        currentPhoto = "";

        // Clear file input
        if (profilePhoto) {
            profilePhoto.value = "";
        }

        // Show default photo
        if (profilePreview) {
            profilePreview.src = DEFAULT_PHOTO;
        }

        // Photo will be permanently updated
        // when user clicks Save Changes.

    });

}


// =====================================
// SAVE PROFILE
// =====================================

if (profileForm) {

    profileForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const profileData = {};

        // Collect all profile fields
        fields.forEach(id => {

            const field = document.getElementById(id);

            profileData[id] = field
                ? field.value.trim()
                : "";

        });

        // Save profile photo
        profileData.photo = currentPhoto;

        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(profileData)
            );

            // Update sidebar and navbar
            updateSharedProfile(profileData);

            alert("Profile updated successfully!");

        } catch (error) {

            alert(
                "Unable to save profile. Please try a smaller photo."
            );

            console.error("Profile save error:", error);

        }

    });


    // =====================================
    // CANCEL CHANGES / RESET PROFILE
    // =====================================

    profileForm.addEventListener("reset", function () {

        setTimeout(() => {

            loadProfile();

        }, 0);

    });

}


// =====================================
// INITIALIZE PROFILE PAGE
// =====================================

loadProfile();


// =====================================
// SHOW / HIDE PASSWORD
// =====================================

const togglePasswordButtons = document.querySelectorAll(
    ".toggle-password"
);

togglePasswordButtons.forEach(button => {

    button.addEventListener("click", function () {

        const targetId = this.dataset.target;
        const passwordInput = document.getElementById(targetId);

        if (!passwordInput) return;

        if (passwordInput.type === "password") {

            passwordInput.type = "text";
            this.textContent = "Hide";

        } else {

            passwordInput.type = "password";
            this.textContent = "Show";

        }

    });

});


// =====================================
// PASSWORD VALIDATION
// =====================================

const updatePasswordBtn = document.getElementById(
    "updatePasswordBtn"
);

const currentPasswordInput = document.getElementById(
    "currentPassword"
);

const newPasswordInput = document.getElementById(
    "newPassword"
);

const confirmNewPasswordInput = document.getElementById(
    "confirmNewPassword"
);

const passwordMessage = document.getElementById(
    "passwordMessage"
);

if (updatePasswordBtn) {

    updatePasswordBtn.addEventListener("click", function () {

        const currentPassword = currentPasswordInput.value;
        const newPassword = newPasswordInput.value;
        const confirmPassword = confirmNewPasswordInput.value;

        // Current password check
        if (!currentPassword) {
            passwordMessage.className = "error";
            passwordMessage.textContent =
                "Please enter your current password.";
            return;
        }

        // New password length
        if (newPassword.length < 8) {
            passwordMessage.textContent =
                "Password must contain at least 8 characters.";
            return;
        }

        // Password strength
        const strongPassword =
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

        if (!strongPassword.test(newPassword)) {
            passwordMessage.textContent =
                "Use uppercase, lowercase and at least one number.";
            return;
        }

        // Old and new password check
        if (currentPassword === newPassword) {
            passwordMessage.textContent =
                "New password must be different.";
            return;
        }

        // Confirm password check
        if (newPassword !== confirmPassword) {
            passwordMessage.textContent =
                "New passwords do not match.";
            return;
        }

        passwordMessage.textContent =
            "Validation successful. Password update requires secure backend authentication.";

    });

}
