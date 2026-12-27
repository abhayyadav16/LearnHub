"use strict";

document.addEventListener("DOMContentLoaded", function () {

    const STORAGE_KEY = "learnhubDailyStreakData";

    const currentStreakElement = document.getElementById("currentStreak");
    const bestStreakElement = document.getElementById("bestStreak");
    const totalDaysElement = document.getElementById("totalLearningDays");

    const weeklyTracker = document.getElementById("weeklyTracker");
    const monthlyCalendar = document.getElementById("monthlyCalendar");
    const calendarMonth = document.getElementById("calendarMonth");

    const previousMonthButton = document.getElementById("previousMonth");
    const nextMonthButton = document.getElementById("nextMonth");
    const completeButton = document.getElementById("completeLearningBtn");
    const completionNote = document.getElementById("completionNote");

    let streakData = { completedDates: [] };
    const today = new Date();

    let displayedMonth = new Date(
        today.getFullYear(),
        today.getMonth(),
        1
    );

    function getDateKey(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        return year + "-" + month + "-" + day;
    }

    function getDateFromKey(key) {
        const parts = key.split("-").map(Number);

        if (parts.length !== 3) return null;

        const date = new Date(parts[0], parts[1] - 1, parts[2]);

        if (
            date.getFullYear() !== parts[0] ||
            date.getMonth() !== parts[1] - 1 ||
            date.getDate() !== parts[2]
        ) {
            return null;
        }

        return date;
    }

    function addDays(date, amount) {
        const result = new Date(date);
        result.setDate(result.getDate() + amount);
        return result;
    }

    function getDayDifference(firstDate, secondDate) {
        const first = new Date(
            firstDate.getFullYear(),
            firstDate.getMonth(),
            firstDate.getDate()
        );

        const second = new Date(
            secondDate.getFullYear(),
            secondDate.getMonth(),
            secondDate.getDate()
        );

        return Math.round((second - first) / 86400000);
    }

    function loadStreakData() {
        try {
            const saved = JSON.parse(
                localStorage.getItem(STORAGE_KEY) || "{}"
            );

            const dates = Array.isArray(saved.completedDates)
                ? saved.completedDates
                : [];

            const todayKey = getDateKey(today);

            streakData.completedDates = [...new Set(dates)]
                .filter(function (key) {
                    if (typeof key !== "string") return false;

                    const date = getDateFromKey(key);

                    return date && key <= todayKey;
                })
                .sort();

        } catch (error) {
            console.error("Unable to load streak data:", error);
            streakData = { completedDates: [] };
        }
    }

    function saveStreakData() {
        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(streakData)
            );

            return true;

        } catch (error) {
            console.error("Unable to save streak data:", error);
            return false;
        }
    }

    function getSortedDates() {
        return streakData.completedDates
            .map(getDateFromKey)
            .filter(Boolean)
            .sort(function (a, b) {
                return a - b;
            });
    }

    function calculateCurrentStreak() {
        const completed = new Set(streakData.completedDates);
        let date = new Date(today);

        if (!completed.has(getDateKey(date))) {
            date = addDays(date, -1);
        }

        let count = 0;

        while (completed.has(getDateKey(date))) {
            count++;
            date = addDays(date, -1);
        }

        return count;
    }

    function calculateBestStreak() {
        const dates = getSortedDates();

        if (!dates.length) return 0;

        let best = 1;
        let current = 1;

        for (let i = 1; i < dates.length; i++) {
            const difference = getDayDifference(
                dates[i - 1],
                dates[i]
            );

            if (difference === 1) {
                current++;
            } else if (difference > 1) {
                current = 1;
            }

            best = Math.max(best, current);
        }

        return best;
    }

    function renderStats() {
        if (currentStreakElement) {
            currentStreakElement.textContent =
                calculateCurrentStreak();
        }

        if (bestStreakElement) {
            bestStreakElement.textContent =
                calculateBestStreak();
        }

        if (totalDaysElement) {
            totalDaysElement.textContent =
                streakData.completedDates.length;
        }
    }

    function renderWeeklyTracker() {
        if (!weeklyTracker) return;

        weeklyTracker.replaceChildren();

        const todayIndex = today.getDay();
        const weekStart = addDays(today, -todayIndex);

        const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

        for (let i = 0; i < 7; i++) {
            const date = addDays(weekStart, i);
            const key = getDateKey(date);

            const day = document.createElement("div");
            day.className = "week-day";

            if (streakData.completedDates.includes(key)) {
                day.classList.add("completed");
            }

            if (key === getDateKey(today)) {
                day.classList.add("today");
            }

            const name = document.createElement("span");
            name.className = "week-day-name";
            name.textContent = dayNames[i];

            const number = document.createElement("span");
            number.className = "week-day-date";
            number.textContent = date.getDate();

            day.append(name, number);
            weeklyTracker.appendChild(day);
        }
    }

    function renderCalendar() {
        if (!monthlyCalendar || !calendarMonth) return;

        monthlyCalendar.replaceChildren();

        const year = displayedMonth.getFullYear();
        const month = displayedMonth.getMonth();

        calendarMonth.textContent =
            displayedMonth.toLocaleDateString("en-US", {
                month: "long",
                year: "numeric"
            });

        const firstDay = new Date(year, month, 1).getDay();
        const totalDays = new Date(year, month + 1, 0).getDate();

        for (let i = 0; i < firstDay; i++) {
            const empty = document.createElement("div");
            empty.className = "calendar-day empty";
            monthlyCalendar.appendChild(empty);
        }

        for (let dayNumber = 1; dayNumber <= totalDays; dayNumber++) {
            const date = new Date(year, month, dayNumber);
            const key = getDateKey(date);

            const day = document.createElement("div");
            day.className = "calendar-day";
            day.textContent = dayNumber;

            if (streakData.completedDates.includes(key)) {
                day.classList.add("completed");
            }

            if (key === getDateKey(today)) {
                day.classList.add("today");
            }

            monthlyCalendar.appendChild(day);
        }

        const isCurrentMonth =
            year === today.getFullYear() &&
            month === today.getMonth();

        if (nextMonthButton) {
            nextMonthButton.disabled = isCurrentMonth;
        }
    }

    function renderStreak() {
        renderStats();
        renderWeeklyTracker();
        renderCalendar();

        const alreadyCompleted =
            streakData.completedDates.includes(getDateKey(today));

        if (completeButton) {
            completeButton.disabled = alreadyCompleted;
            completeButton.textContent = alreadyCompleted
                ? "✓ Today's Learning Completed"
                : "✓ Mark Today as Completed";
        }

        if (completionNote) {
            completionNote.textContent = alreadyCompleted
                ? "Great work! Today's learning has been recorded."
                : "Complete your learning today to maintain your streak.";
        }
    }

    function completeTodayLearning() {
        const todayKey = getDateKey(today);

        if (streakData.completedDates.includes(todayKey)) return;

        streakData.completedDates.push(todayKey);
        streakData.completedDates.sort();

        if (!saveStreakData()) {
            streakData.completedDates =
                streakData.completedDates.filter(function (date) {
                    return date !== todayKey;
                });

            alert("Unable to save your learning record. Please try again.");
            return;
        }

        renderStreak();
    }

    if (previousMonthButton) {
        previousMonthButton.addEventListener("click", function () {
            displayedMonth.setMonth(displayedMonth.getMonth() - 1);
            renderCalendar();
        });
    }

    if (nextMonthButton) {
        nextMonthButton.addEventListener("click", function () {
            const next = new Date(
                displayedMonth.getFullYear(),
                displayedMonth.getMonth() + 1,
                1
            );

            const current = new Date(
                today.getFullYear(),
                today.getMonth(),
                1
            );

            if (next <= current) {
                displayedMonth = next;
                renderCalendar();
            }
        });
    }

    if (completeButton) {
        completeButton.addEventListener(
            "click",
            completeTodayLearning
        );
    }

    loadStreakData();
    renderStreak();

    console.log("LearnHub Daily Learning Streak Initialized!");
});
