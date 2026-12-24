
/* ==========================================
   LEARNHUB - DAILY LEARNING STREAK
   Dashboard JavaScript
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    "use strict";

    /* ======================================
       1. STORAGE CONFIGURATION
    ====================================== */

    const STORAGE_KEY = "learnhubDailyStreakData";

    let streakData = {
        completedDates: []
    };


    /* ======================================
       2. LOAD SAVED DATA
    ====================================== */

    function loadStreakData() {

        try {

            const savedData = localStorage.getItem(STORAGE_KEY);

            if (savedData) {

                const parsedData = JSON.parse(savedData);

                if (
                    parsedData &&
                    Array.isArray(parsedData.completedDates)
                ) {
                    streakData = parsedData;
                }

            }

        } catch (error) {

            console.error(
                "LearnHub: Unable to load streak data.",
                error
            );

        }

    }


    /* ======================================
       3. SAVE DATA
    ====================================== */

    function saveStreakData() {

        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(streakData)
            );

        } catch (error) {

            console.error(
                "LearnHub: Unable to save streak data.",
                error
            );

        }

    }


    /* ======================================
       4. DATE FUNCTIONS
    ====================================== */

    function getDateKey(date = new Date()) {

        const year = date.getFullYear();

        const month = String(
            date.getMonth() + 1
        ).padStart(2, "0");

        const day = String(
            date.getDate()
        ).padStart(2, "0");

        return `${year}-${month}-${day}`;

    }


    function getDateFromKey(dateKey) {

        const [year, month, day] = dateKey
            .split("-")
            .map(Number);

        return new Date(year, month - 1, day);

    }


    function addDays(date, days) {

        const result = new Date(date);

        result.setDate(result.getDate() + days);

        return result;

    }


    function getSortedDates() {

        return [...new Set(streakData.completedDates)]
            .filter(date => /^\d{4}-\d{2}-\d{2}$/.test(date))
            .sort();

    }


    /* ======================================
       5. CURRENT STREAK
    ====================================== */

    function calculateCurrentStreak() {

        const completedDates = new Set(getSortedDates());

        const today = new Date();

        const todayKey = getDateKey(today);

        const yesterdayKey = getDateKey(
            addDays(today, -1)
        );

        let currentDate;

        if (completedDates.has(todayKey)) {

            currentDate = today;

        } else if (completedDates.has(yesterdayKey)) {

            currentDate = addDays(today, -1);

        } else {

            return 0;

        }

        let streak = 0;

        while (
            completedDates.has(getDateKey(currentDate))
        ) {

            streak++;

            currentDate = addDays(currentDate, -1);

        }

        return streak;

    }


    /* ======================================
       6. BEST STREAK
    ====================================== */

    function calculateBestStreak() {

        const dates = getSortedDates();

        if (dates.length === 0) {
            return 0;
        }

        let bestStreak = 1;

        let currentStreak = 1;

        for (let i = 1; i < dates.length; i++) {

            const previousDate = getDateFromKey(
                dates[i - 1]
            );

            const currentDate = getDateFromKey(
                dates[i]
            );

            const difference = Math.round(
                (currentDate - previousDate) /
                (1000 * 60 * 60 * 24)
            );

            if (difference === 1) {

                currentStreak++;

            } else if (difference > 1) {

                currentStreak = 1;

            }

            bestStreak = Math.max(
                bestStreak,
                currentStreak
            );

        }

        return bestStreak;

    }


    /* ======================================
       7. WEEKLY TRACKER
    ====================================== */

    function renderWeeklyTracker() {

        const tracker = document.getElementById(
            "weeklyTracker"
        );

        if (!tracker) return;

        tracker.innerHTML = "";

        const today = new Date();

        const day = today.getDay();

        const mondayOffset = day === 0 ? -6 : 1 - day;

        const monday = addDays(today, mondayOffset);

        const completedDates = new Set(getSortedDates());

        const days = [
            "Mon",
            "Tue",
            "Wed",
            "Thu",
            "Fri",
            "Sat",
            "Sun"
        ];

        days.forEach(function (dayName, index) {

            const date = addDays(monday, index);

            const dateKey = getDateKey(date);

            const completed = completedDates.has(dateKey);

            const item = document.createElement("div");

            item.className = "streak-day";

            if (completed) {
                item.classList.add("completed");
            }

            if (dateKey === getDateKey(today)) {
                item.classList.add("today");
            }

            const label = document.createElement("span");

            label.textContent = dayName;

            const number = document.createElement("span");

            number.textContent = date.getDate();

            const status = document.createElement("span");

            status.textContent = completed ? "✓" : "•";

            item.append(label, number, status);

            tracker.appendChild(item);

        });

    }


    /* ======================================
       8. MONTHLY CALENDAR
    ====================================== */

    let calendarDate = new Date();

    function renderMonthlyCalendar() {

        const calendar = document.getElementById(
            "monthlyCalendar"
        );

        const monthLabel = document.getElementById(
            "calendarMonth"
        );

        if (!calendar || !monthLabel) return;

        calendar.innerHTML = "";

        const year = calendarDate.getFullYear();

        const month = calendarDate.getMonth();

        monthLabel.textContent = calendarDate.toLocaleDateString(
            "en-IN",
            {
                month: "long",
                year: "numeric"
            }
        );

        const firstDay = new Date(year, month, 1);

        const lastDay = new Date(year, month + 1, 0);

        const completedDates = new Set(getSortedDates());

        const startingDay = (firstDay.getDay() + 6) % 7;

        const dayNames = [
            "Mon", "Tue", "Wed", "Thu",
            "Fri", "Sat", "Sun"
        ];

        dayNames.forEach(function (name) {

            const heading = document.createElement("div");

            heading.className = "calendar-day-name";

            heading.textContent = name;

            calendar.appendChild(heading);

        });

        for (let i = 0; i < startingDay; i++) {

            const blank = document.createElement("div");

            blank.className = "calendar-empty";

            calendar.appendChild(blank);

        }

        for (let day = 1; day <= lastDay.getDate(); day++) {

            const date = new Date(year, month, day);

            const dateKey = getDateKey(date);

            const cell = document.createElement("div");

            cell.className = "calendar-date";

            cell.textContent = day;

            if (completedDates.has(dateKey)) {
                cell.classList.add("completed");
            }

            if (dateKey === getDateKey()) {
                cell.classList.add("today");
            }

            calendar.appendChild(cell);

        }

    }


    /* ======================================
       9. UPDATE DASHBOARD STATISTICS
    ====================================== */

    function updateDashboardStats() {

        const currentStreak = calculateCurrentStreak();

        const bestStreak = calculateBestStreak();

        const totalDays = getSortedDates().length;

        const streakCount = document.getElementById(
            "dashboardStreakCount"
        );

        if (streakCount) {
            streakCount.textContent = currentStreak + " Days";
        }

        const currentElement = document.getElementById(
            "currentStreak"
        );

        if (currentElement) {
            currentElement.textContent = currentStreak;
        }

        const bestElement = document.getElementById(
            "bestStreak"
        );

        if (bestElement) {
            bestElement.textContent = bestStreak;
        }

        const totalElement = document.getElementById(
            "totalLearningDays"
        );

        if (totalElement) {
            totalElement.textContent = totalDays;
        }

    }


    /* ======================================
       10. COMPLETE TODAY'S LEARNING
    ====================================== */

    function completeTodayLearning() {

        const todayKey = getDateKey();

        const completedDates = getSortedDates();

        if (completedDates.includes(todayKey)) {

            alert("Today's learning is already completed!");

            return;

        }

        streakData.completedDates.push(todayKey);

        saveStreakData();

        renderStreak();

        alert("Great work! Today's learning is completed.");

    }


    /* ======================================
       11. RENDER STREAK
    ====================================== */

    function renderStreak() {

        updateDashboardStats();

        renderWeeklyTracker();

        renderMonthlyCalendar();

        const completeButton = document.getElementById(
            "completeLearningBtn"
        );

        if (completeButton) {

            const completed = getSortedDates().includes(
                getDateKey()
            );

            completeButton.disabled = completed;

            completeButton.textContent = completed
                ? "Today's Learning Completed ✓"
                : "Mark Today's Learning Complete";

        }

    }


    /* ======================================
       12. CALENDAR NAVIGATION
    ====================================== */

    const previousMonth = document.getElementById(
        "previousMonth"
    );

    const nextMonth = document.getElementById(
        "nextMonth"
    );

    if (previousMonth) {

        previousMonth.addEventListener("click", function () {

            calendarDate.setMonth(
                calendarDate.getMonth() - 1
            );

            renderMonthlyCalendar();

        });

    }

    if (nextMonth) {

        nextMonth.addEventListener("click", function () {

            const today = new Date();

            const nextDate = new Date(
                calendarDate.getFullYear(),
                calendarDate.getMonth() + 1,
                1
            );

            const currentMonth = new Date(
                today.getFullYear(),
                today.getMonth(),
                1
            );

            if (nextDate <= currentMonth) {

                calendarDate = nextDate;

                renderMonthlyCalendar();

            }

        });

    }


    /* ======================================
       13. BUTTON EVENT
    ====================================== */

    const completeButton = document.getElementById(
        "completeLearningBtn"
    );

    if (completeButton) {

        completeButton.addEventListener(
            "click",
            completeTodayLearning
        );

    }


    /* ======================================
       14. INITIALIZE
    ====================================== */

    loadStreakData();

    renderStreak();

    console.log(
        "LearnHub Dashboard & Daily Streak Initialized!"
    );

});
