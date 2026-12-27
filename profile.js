
"use strict";

// =====================================
// LEARNHUB - STUDENT PROFILE
// =====================================

// DOM ELEMENTS
const profileForm = document.getElementById("profileForm");
const profilePhoto = document.getElementById("profilePhoto");
const profilePreview = document.getElementById("profilePreview");
const removePhoto = document.getElementById("removePhoto");

const STORAGE_KEY = "learnhubStudentProfile";
const DEFAULT_PHOTO = "https://placehold.co/100x100?text=User";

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
// STORAGE HELPER
// =====================================

function getSavedProfile() {
    try {
        const data = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || "{}"
        );

        return data && typeof data === "object" && !Array.isArray(data)
            ? data
            : {};

    } catch (error) {
        console.error("Profile loading error:", error);
        return {};
    }
}

// =====================================
// PASSWORD MESSAGE HELPER
// =====================================

function showPasswordMessage(message, type = "error") {
    const passwordMessage = document.getElementById("passwordMessage");

    if (!passwordMessage) return;

    passwordMessage.textContent = message;
    passwordMessage.className = type;
}

// =====================================
// LOAD SAVED PROFILE
// =====================================

function loadProfile() {
    const savedData = getSavedProfile();

    fields.forEach(id => {
        const field = document.getElementById(id);

        if (field) {
            field.value = savedData[id] ?? "";
        }
    });

    currentPhoto = savedData.photo || "";

    if (profilePreview) {
        profilePreview.src = currentPhoto || DEFAULT_PHOTO;
    }

    updateSharedProfile(savedData);
}

// =====================================
// UPDATE SHARED NAVBAR PROFILE
// =====================================

function updateSharedProfile(profileData) {
    const sidebarName = document.getElementById("sidebarStudentName");
    const sidebarEnrollment = document.getElementById("sidebarEnrollment");
    const sidebarPhoto = document.getElementById("sidebarStudentPhoto");
    const navbarPhoto = document.getElementById("navbarStudentPhoto");

    if (sidebarName && profileData.fullName) {
        sidebarName.textContent = profileData.fullName;
    }

    if (sidebarEnrollment) {
        sidebarEnrollment.textContent = profileData.enrollment || "";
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
        const file = this.files && this.files[0];

        if (!file) return;

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp",
            "image/gif"
        ];

        if (!allowedTypes.includes(file.type)) {
            alert("Please select a JPG, PNG, WEBP or GIF image.");
            this.value = "";
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            alert("Image size must be less than 2 MB.");
            this.value = "";
            return;
        }

        const reader = new FileReader();

        reader.onload = function (event) {
            const image = new Image();

            image.onload = function () {
                currentPhoto = event.target.result;

                if (profilePreview) {
                    profilePreview.src = currentPhoto;
                }
            };

            image.onerror = function () {
                alert("Invalid image. Please select another image.");
                profilePhoto.value = "";
            };

            image.src = event.target.result;
        };

        reader.onerror = function () {
            alert("Unable to load image. Please try again.");
            profilePhoto.value = "";
        };

        reader.readAsDataURL(file);
    });
}

// =====================================
// REMOVE PROFILE PHOTO
// =====================================

if (removePhoto) {
    removePhoto.addEventListener("click", function () {
        currentPhoto = "";

        if (profilePhoto) {
            profilePhoto.value = "";
        }

        if (profilePreview) {
            profilePreview.src = DEFAULT_PHOTO;
        }
    });
}

// =====================================
// SAVE PROFILE
// =====================================

if (profileForm) {
    profileForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const profileData = getSavedProfile();

        fields.forEach(id => {
            const field = document.getElementById(id);

            if (field) {
                profileData[id] = field.value.trim();
            }
        });

        profileData.photo = currentPhoto;

        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(profileData)
            );

            updateSharedProfile(profileData);

            alert("Profile updated successfully!");

        } catch (error) {
            console.error("Profile save error:", error);

            alert(
                "Unable to save profile. Please try a smaller image."
            );
        }
    });

    // =====================================
    // CANCEL / RESET CHANGES
    // =====================================

    profileForm.addEventListener("reset", function () {
        setTimeout(function () {
            loadProfile();

            const passwordFields = [
                "currentPassword",
                "newPassword",
                "confirmNewPassword"
            ];

            passwordFields.forEach(id => {
                const input = document.getElementById(id);

                if (input) {
                    input.value = "";
                    input.type = "password";
                }
            });

            document.querySelectorAll(".toggle-password").forEach(button => {
                button.textContent = "Show";
            });

            showPasswordMessage("");
        }, 0);
    });
}

// =====================================
// SHOW / HIDE PASSWORD
// =====================================

document.querySelectorAll(".toggle-password").forEach(button => {
    button.addEventListener("click", function () {
        const targetId = this.dataset.target;
        const passwordInput = document.getElementById(targetId);

        if (!passwordInput) return;

        const isHidden = passwordInput.type === "password";

        passwordInput.type = isHidden ? "text" : "password";
        this.textContent = isHidden ? "Hide" : "Show";
    });
});

// =====================================
// PASSWORD VALIDATION
// =====================================

const updatePasswordBtn = document.getElementById("updatePasswordBtn");

if (updatePasswordBtn) {
    updatePasswordBtn.addEventListener("click", function () {
        const currentPasswordInput =
            document.getElementById("currentPassword");

        const newPasswordInput =
            document.getElementById("newPassword");

        const confirmNewPasswordInput =
            document.getElementById("confirmNewPassword");

        if (
            !currentPasswordInput ||
            !newPasswordInput ||
            !confirmNewPasswordInput
        ) return;

        const currentPassword = currentPasswordInput.value;
        const newPassword = newPasswordInput.value;
        const confirmPassword = confirmNewPasswordInput.value;

        if (!currentPassword) {
            showPasswordMessage("Please enter your current password.");
            return;
        }

        if (newPassword.length < 8) {
            showPasswordMessage(
                "Password must contain at least 8 characters."
            );
            return;
        }

        const strongPassword =
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

        if (!strongPassword.test(newPassword)) {
            showPasswordMessage(
                "Use uppercase, lowercase and at least one number."
            );
            return;
        }

        if (currentPassword === newPassword) {
            showPasswordMessage(
                "New password must be different from current password."
            );
            return;
        }

        if (newPassword !== confirmPassword) {
            showPasswordMessage("New passwords do not match.");
            return;
        }

        showPasswordMessage(
            "Validation successful. Actual password change requires backend authentication.",
            "success"
        );
    });
}

// =====================================
// INITIALIZE PROFILE PAGE
// =====================================

loadProfile();
