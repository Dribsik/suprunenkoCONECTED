/* =========================================================
   UROLOG SUPRUNENKO
   PERSONAL CABINET — GLOBAL JAVASCRIPT
   VERSION 4.0
========================================================= */

"use strict";


/* =========================================================
   STORAGE
========================================================= */

const PROFILE_KEY = "urologProfile";
const APPOINTMENTS_KEY = "urologAppointments";
const THEME_KEY = "theme";
const COOKIE_KEY = "cookieChoice";


/* =========================================================
   HELPERS
========================================================= */

function getElement(id) {
    return document.getElementById(id);
}


function getProfile() {

    const saved = localStorage.getItem(PROFILE_KEY);

    if (!saved) {
        return null;
    }

    try {

        return JSON.parse(saved);

    } catch (error) {

        localStorage.removeItem(PROFILE_KEY);

        return null;
    }
}


function saveProfile(profile) {

    localStorage.setItem(
        PROFILE_KEY,
        JSON.stringify(profile)
    );
}


function deleteProfile() {

    localStorage.removeItem(PROFILE_KEY);
}


function getAppointments() {

    const saved =
        localStorage.getItem(APPOINTMENTS_KEY);

    if (!saved) {
        return [];
    }

    try {

        const data = JSON.parse(saved);

        return Array.isArray(data)
            ? data
            : [];

    } catch {

        return [];
    }
}


function saveAppointments(appointments) {

    localStorage.setItem(
        APPOINTMENTS_KEY,
        JSON.stringify(appointments)
    );
}


/* =========================================================
   THEME
========================================================= */

const themeToggle =
    getElement("themeToggle");


function loadTheme() {

    const savedTheme =
        localStorage.getItem(THEME_KEY);

    const isDark =
        savedTheme === "dark";

    document.body.classList.toggle(
        "dark-mode",
        isDark
    );

    if (themeToggle) {

        themeToggle.textContent =
            isDark ? "☀️" : "🌙";
    }
}


loadTheme();


if (themeToggle) {

    themeToggle.addEventListener(
        "click",
        function () {

            const isDark =
                document.body.classList.toggle(
                    "dark-mode"
                );

            localStorage.setItem(
                THEME_KEY,
                isDark ? "dark" : "light"
            );

            themeToggle.textContent =
                isDark ? "☀️" : "🌙";

        }
    );
}


/* =========================================================
   COOKIE
========================================================= */

const cookieBanner =
    getElement("cookieBanner");

const acceptCookies =
    getElement("acceptCookies");

const rejectCookies =
    getElement("rejectCookies");


if (
    cookieBanner &&
    localStorage.getItem(COOKIE_KEY)
) {

    cookieBanner.classList.add("hidden");
}


if (acceptCookies) {

    acceptCookies.addEventListener(
        "click",
        function () {

            localStorage.setItem(
                COOKIE_KEY,
                "accepted"
            );

            cookieBanner.classList.add(
                "hidden"
            );

        }
    );
}


if (rejectCookies) {

    rejectCookies.addEventListener(
        "click",
        function () {

            localStorage.setItem(
                COOKIE_KEY,
                "rejected"
            );

            cookieBanner.classList.add(
                "hidden"
            );

        }
    );
}


/* =========================================================
   CABINET HEADER
========================================================= */

function updateCabinetLink() {

    const cabinetLink =
        getElement("cabinetLink");

    if (!cabinetLink) {
        return;
    }

    const profile =
        getProfile();

    if (!profile) {

        cabinetLink.innerHTML =
            "👤 Кабінет";

        return;
    }

    const firstName =
        (profile.name || "Кабінет")
            .trim()
            .split(/\s+/)[0];

    cabinetLink.innerHTML =
        "👤 " + firstName;
}


updateCabinetLink();


/* =========================================================
   FORMAT DATE
========================================================= */

function formatDate(date) {

    if (!date) {
        return "—";
    }

    const parts =
        String(date).split("-");

    if (parts.length !== 3) {
        return date;
    }

    return (
        parts[2] +
        "." +
        parts[1] +
        "." +
        parts[0]
    );
}


function getAppointmentDateTime(appointment) {

    if (!appointment.date) {
        return null;
    }

    const time =
        appointment.time || "00:00";

    const date =
        new Date(
            appointment.date +
            "T" +
            time
        );

    return isNaN(date.getTime())
        ? null
        : date;
}


/* =========================================================
   STATUS
========================================================= */

function getStatusClass(status) {

    switch (status) {

        case "Підтверджено":
            return "confirmed";

        case "Завершено":
            return "completed";

        case "Скасовано":
            return "cancelled";

        default:
            return "pending";
    }
}


function getStatusIcon(status) {

    switch (status) {

        case "Підтверджено":
            return "✓";

        case "Завершено":
            return "✓";

        case "Скасовано":
            return "×";

        default:
            return "◷";
    }
}


/* =========================================================
   PROFILE INFORMATION
========================================================= */

function updateProfileInfo() {

    const profile =
        getProfile();

    if (!profile) {
        return;
    }

    const userName =
        getElement("userName");

    const displayName =
        getElement("displayName");

    const displayPhone =
        getElement("displayPhone");

    const displayEmail =
        getElement("displayEmail");


    if (userName) {

        userName.textContent =
            profile.name || "Користувач";
    }


    if (displayName) {

        displayName.textContent =
            profile.name || "—";
    }


    if (displayPhone) {

        displayPhone.textContent =
            profile.phone || "—";
    }


    if (displayEmail) {

        displayEmail.textContent =
            profile.email || "Не вказано";
    }
}


/* =========================================================
   PROFILE FORM
========================================================= */

const profileForm =
    getElement("profileForm");


if (profileForm) {

    profileForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            const name =
                getElement("profileName")
                    .value
                    .trim();

            const phone =
                getElement("profilePhone")
                    .value
                    .trim();

            const email =
                getElement("profileEmail")
                    .value
                    .trim();


            if (!name || !phone) {

                alert(
                    "Будь ласка, заповніть ім’я та номер телефону."
                );

                return;
            }


            saveProfile({
                name,
                phone,
                email
            });


            updateCabinetLink();

            updateCabinetPage();


            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }
    );
}


/* =========================================================
   EDIT PROFILE
========================================================= */

const editProfile =
    getElement("editProfile");

const editBox =
    getElement("editBox");

const editForm =
    getElement("editForm");

const cancelEdit =
    getElement("cancelEdit");

const cancelEditTop =
    getElement("cancelEditTop");


function closeEditProfile() {

    if (editBox) {

        editBox.classList.add(
            "hidden"
        );
    }
}


function openEditProfile() {

    const profile =
        getProfile();

    if (!profile || !editBox) {
        return;
    }


    const editName =
        getElement("editName");

    const editPhone =
        getElement("editPhone");

    const editEmail =
        getElement("editEmail");


    if (editName) {

        editName.value =
            profile.name || "";
    }


    if (editPhone) {

        editPhone.value =
            profile.phone || "";
    }


    if (editEmail) {

        editEmail.value =
            profile.email || "";
    }


    editBox.classList.remove(
        "hidden"
    );


    setTimeout(function () {

        editBox.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 50);
}


if (editProfile) {

    editProfile.addEventListener(
        "click",
        openEditProfile
    );
}


if (cancelEdit) {

    cancelEdit.addEventListener(
        "click",
        closeEditProfile
    );
}


if (cancelEditTop) {

    cancelEditTop.addEventListener(
        "click",
        closeEditProfile
    );
}


if (editForm) {

    editForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const name =
                getElement("editName")
                    .value
                    .trim();

            const phone =
                getElement("editPhone")
                    .value
                    .trim();

            const email =
                getElement("editEmail")
                    .value
                    .trim();


            if (!name || !phone) {

                alert(
                    "Ім’я та телефон є обов’язковими."
                );

                return;
            }


            saveProfile({
                name,
                phone,
                email
            });


            closeEditProfile();

            updateProfileInfo();

            updateCabinetLink();


            showNotification(
                "Дані профілю збережено",
                "Ваші контактні дані успішно оновлено."
            );

        }
    );
}


/* =========================================================
   DASHBOARD VISIBILITY
========================================================= */

function updateCabinetPage() {

    const authBlock =
        getElement("authBlock");

    const dashboard =
        getElement("dashboard");


    if (!authBlock || !dashboard) {
        return;
    }


    const profile =
        getProfile();


    if (!profile) {

        authBlock.classList.remove(
            "hidden"
        );

        dashboard.classList.add(
            "hidden"
        );

        return;
    }


    authBlock.classList.add(
        "hidden"
    );

    dashboard.classList.remove(
        "hidden"
    );


    updateProfileInfo();

    renderAppointmentHistory();

    updateStatistics();

    renderNextAppointment();

}


updateCabinetPage();


/* =========================================================
   SORT APPOINTMENTS
========================================================= */

function sortAppointments(appointments) {

    return [...appointments].sort(
        function (a, b) {

            const dateA =
                getAppointmentDateTime(a);

            const dateB =
                getAppointmentDateTime(b);


            if (!dateA && !dateB) {
                return 0;
            }

            if (!dateA) {
                return 1;
            }

            if (!dateB) {
                return -1;
            }


            return dateB - dateA;
        }
    );
}


/* =========================================================
   STATISTICS
========================================================= */

function updateStatistics() {

    const appointments =
        getAppointments();


    const total =
        getElement("totalAppointments");

    const upcoming =
        getElement("upcomingAppointments");

    const confirmed =
        getElement("confirmedAppointments");


    const now =
        new Date();


    let upcomingCount = 0;
    let confirmedCount = 0;


    appointments.forEach(
        function (appointment) {

            const date =
                getAppointmentDateTime(
                    appointment
                );


            if (
                appointment.status ===
                "Підтверджено"
            ) {

                confirmedCount++;
            }


            if (
                date &&
                date >= now &&
                appointment.status !==
                "Скасовано" &&
                appointment.status !==
                "Завершено"
            ) {

                upcomingCount++;
            }

        }
    );


    if (total) {

        animateNumber(
            total,
            appointments.length
        );
    }


    if (upcoming) {

        animateNumber(
            upcoming,
            upcomingCount
        );
    }


    if (confirmed) {

        animateNumber(
            confirmed,
            confirmedCount
        );
    }
}


/* =========================================================
   NUMBER ANIMATION
========================================================= */

function animateNumber(element, value) {

    const start =
        Number(element.textContent) || 0;

    const end =
        Number(value) || 0;


    if (start === end) {

        element.textContent =
            end;

        return;
    }


    const duration = 350;
    const startTime = performance.now();


    function update(currentTime) {

        const progress =
            Math.min(
                (currentTime - startTime) /
                duration,
                1
            );


        const current =
            Math.round(
                start +
                (end - start) *
                progress
            );


        element.textContent =
            current;


        if (progress < 1) {

            requestAnimationFrame(
                update
            );
        }
    }


    requestAnimationFrame(
        update
    );
}


/* =========================================================
   NEXT APPOINTMENT
========================================================= */

function renderNextAppointment() {

    const container =
        getElement(
            "nextAppointmentContent"
        );


    if (!container) {
        return;
    }


    const appointments =
        getAppointments();


    const now =
        new Date();


    const upcoming =
        appointments
            .filter(
                function (appointment) {

                    const date =
                        getAppointmentDateTime(
                            appointment
                        );


                    return (
                        date &&
                        date >= now &&
                        appointment.status !==
                        "Скасовано" &&
                        appointment.status !==
                        "Завершено"
                    );
                }
            )
            .sort(
                function (a, b) {

                    return (
                        getAppointmentDateTime(a) -
                        getAppointmentDateTime(b)
                    );
                }
            );


    if (!upcoming.length) {

        container.innerHTML = `

            <div class="next-empty">

                <div class="next-empty-icon">
                    📅
                </div>

                <div>

                    <span>
                        ВІЗИТІВ ПОКИ НЕМАЄ
                    </span>

                    <h3>
                        Плануйте наступний прийом
                    </h3>

                    <p>
                        Оберіть зручну дату та час
                        для консультації лікаря.
                    </p>

                </div>

                <a
                    href="zapis.html"
                    class="appointment-submit"
                >
                    Записатися
                    <span>→</span>
                </a>

            </div>

        `;

        return;
    }


    const appointment =
        upcoming[0];


    const status =
        appointment.status ||
        "Очікує підтвердження";


    container.innerHTML = `

        <div class="next-appointment-card">

            <div class="next-date">

                <small>
                    ${formatDate(appointment.date)}
                </small>

                <strong>
                    ${appointment.time || "—"}
                </strong>

            </div>


            <div class="next-details">

                <span class="next-label">
                    НАЙБЛИЖЧИЙ ПРИЙОМ
                </span>

                <h3>
                    ${
                        appointment.service ||
                        "Прийом уролога"
                    }
                </h3>

                <p>
                    👨‍⚕️ Лікар Супруненко
                </p>

                <span
                    class="
                        history-status
                        ${getStatusClass(status)}
                    "
                >
                    ${getStatusIcon(status)}
                    ${escapeHTML(status)}
                </span>

            </div>


            <div class="next-arrow">
                →
            </div>

        </div>

    `;
}


/* =========================================================
   HISTORY
========================================================= */

function renderAppointmentHistory() {

    const historyList =
        getElement("historyList");

    const emptyHistory =
        getElement("emptyHistory");


    if (!historyList) {
        return;
    }


    const appointments =
        sortAppointments(
            getAppointments()
        );


    historyList.innerHTML = "";


    if (!appointments.length) {

        if (emptyHistory) {

            emptyHistory.classList.remove(
                "hidden"
            );
        }

        return;
    }


    if (emptyHistory) {

        emptyHistory.classList.add(
            "hidden"
        );
    }


    appointments.forEach(
        function (appointment) {

            const card =
                document.createElement("article");


            card.className =
                "history-card";


            const status =
                appointment.status ||
                "Очікує підтвердження";


            const service =
                appointment.service ||
                "Прийом уролога";


            card.innerHTML = `

                <div class="history-card-top">

                    <div class="history-date">

                        <div class="history-date-icon">
                            ${status === "Скасовано" ? "×" : "📅"}
                        </div>

                        <div>

                            <strong>
                                ${formatDate(
                                    appointment.date
                                )}
                            </strong>

                            <small>
                                🕐
                                ${
                                    appointment.time ||
                                    "Час не вказано"
                                }
                            </small>

                        </div>

                    </div>


                    <span
                        class="
                            history-status
                            ${getStatusClass(status)}
                        "
                    >
                        ${getStatusIcon(status)}
                        ${escapeHTML(status)}
                    </span>

                </div>


                <div class="history-card-body">

                    <div class="history-info">

                        <span>
                            🩺
                        </span>

                        <div>

                            <small>
                                Послуга
                            </small>

                            <strong>
                                ${escapeHTML(service)}
                            </strong>

                        </div>

                    </div>


                    <div class="history-info">

                        <span>
                            👤
                        </span>

                        <div>

                            <small>
                                Пацієнт
                            </small>

                            <strong>
                                ${escapeHTML(
                                    appointment.name ||
                                    "Не вказано"
                                )}
                            </strong>

                        </div>

                    </div>


                    <div class="history-info">

                        <span>
                            📞
                        </span>

                        <div>

                            <small>
                                Телефон
                            </small>

                            <strong>
                                ${escapeHTML(
                                    appointment.phone ||
                                    "—"
                                )}
                            </strong>

                        </div>

                    </div>


                    ${
                        appointment.message
                        ?
                        `
                        <div class="history-message">

                            <small>
                                Додаткова інформація
                            </small>

                            <p>
                                ${escapeHTML(
                                    appointment.message
                                )}
                            </p>

                        </div>
                        `
                        :
                        ""
                    }

                </div>


                <div class="history-card-footer">

                    <span>
                        Урологічний кабінет · Полтава
                    </span>

                    <button
                        type="button"
                        class="history-delete"
                        data-id="${escapeHTML(
                            String(
                                appointment.id || ""
                            )
                        )}"
                    >
                        Видалити
                    </button>

                </div>

            `;


            historyList.appendChild(card);
        }
    );


    historyList
        .querySelectorAll(".history-delete")
        .forEach(
            function (button) {

                button.addEventListener(
                    "click",
                    function () {

                        deleteAppointment(
                            button.dataset.id
                        );

                    }
                );

            }
        );
}


/* =========================================================
   DELETE APPOINTMENT
========================================================= */

function deleteAppointment(id) {

    if (!id) {
        return;
    }


    const confirmed =
        confirm(
            "Видалити цей запис з історії?"
        );


    if (!confirmed) {
        return;
    }


    const appointments =
        getAppointments();


    const filtered =
        appointments.filter(
            function (appointment) {

                return (
                    String(
                        appointment.id
                    ) !== String(id)
                );
            }
        );


    saveAppointments(
        filtered
    );


    renderAppointmentHistory();

    updateStatistics();

    renderNextAppointment();


    showNotification(
        "Запис видалено",
        "Запис було видалено з історії."
    );
}


/* =========================================================
   AUTO-FILL APPOINTMENT FORM
========================================================= */

function autofillAppointmentForm() {

    const profile =
        getProfile();


    if (!profile) {
        return;
    }


    const name =
        getElement("name");

    const phone =
        getElement("phone");

    const email =
        getElement("email");


    if (name && !name.value) {

        name.value =
            profile.name || "";
    }


    if (phone && !phone.value) {

        phone.value =
            profile.phone || "";
    }


    if (email && !email.value) {

        email.value =
            profile.email || "";
    }
}


autofillAppointmentForm();


/* =========================================================
   LOGOUT
========================================================= */

const logoutButton =
    getElement("logoutButton");


if (logoutButton) {

    logoutButton.addEventListener(
        "click",
        function () {

            const confirmed =
                confirm(
                    "Ви дійсно хочете вийти з особистого кабінету?"
                );


            if (!confirmed) {
                return;
            }


            deleteProfile();


            updateCabinetLink();

            updateCabinetPage();


            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });


            showNotification(
                "Ви вийшли з кабінету",
                "Профіль залишився збереженим у браузері лише до повторного створення."
            );

        }
    );
}


/* =========================================================
   NOTIFICATION
========================================================= */

function showNotification(title, text) {

    const old =
        document.querySelector(
            ".cabinet-notification"
        );


    if (old) {
        old.remove();
    }


    const notification =
        document.createElement("div");


    notification.className =
        "cabinet-notification";


    notification.innerHTML = `

        <div class="notification-icon">
            ✓
        </div>

        <div>

            <strong>
                ${escapeHTML(title)}
            </strong>

            <p>
                ${escapeHTML(text)}
            </p>

        </div>

        <button
            type="button"
            aria-label="Закрити"
        >
            ×
        </button>

    `;


    document.body.appendChild(
        notification
    );


    const close =
        notification.querySelector(
            "button"
        );


    close.addEventListener(
        "click",
        function () {

            notification.remove();

        }
    );


    requestAnimationFrame(
        function () {

            notification.classList.add(
                "show"
            );

        }
    );


    setTimeout(
        function () {

            notification.classList.remove(
                "show"
            );

            setTimeout(
                function () {

                    notification.remove();

                },
                300
            );

        },
        4000
    );
}


/* =========================================================
   SAFE HTML
========================================================= */

function escapeHTML(value) {

    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}


/* =========================================================
   STORAGE EVENT
   Оновлює кабінет, якщо localStorage
   змінився в іншій вкладці.
========================================================= */

window.addEventListener(
    "storage",
    function (event) {

        if (
            event.key ===
            APPOINTMENTS_KEY
        ) {

            renderAppointmentHistory();

            updateStatistics();

            renderNextAppointment();
        }


        if (
            event.key ===
            PROFILE_KEY
        ) {

            updateCabinetLink();

            updateCabinetPage();
        }


        if (
            event.key ===
            THEME_KEY
        ) {

            loadTheme();
        }

    }
);


/* =========================================================
   FINAL INIT
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        updateCabinetLink();

        updateCabinetPage();

        autofillAppointmentForm();

    }
);
/* =========================================================
   GLOBAL SITE
   COMMON JAVASCRIPT
========================================================= */


/* =========================================================
   ACTIVE PAGE
========================================================= */

function setActivePage() {

    const currentPage =
        window.location.pathname
            .split("/")
            .pop() || "index.html";

    document.querySelectorAll("nav a").forEach(
        function (link) {

            const href =
                link.getAttribute("href");

            if (!href) {
                return;
            }

            if (
                href === currentPage &&
                !link.classList.contains("theme-toggle")
            ) {

                link.classList.add("active");

            } else if (
                !link.classList.contains("appointment-button") &&
                !link.classList.contains("cabinet-button") &&
                !link.classList.contains("ai-button")
            ) {

                link.classList.remove("active");
            }

        }
    );
}


/* =========================================================
   SMOOTH SCROLL
========================================================= */

function enableSmoothScroll() {

    document.querySelectorAll(
        'a[href^="#"]'
    ).forEach(
        function (link) {

            link.addEventListener(
                "click",
                function (event) {

                    const targetId =
                        link.getAttribute("href");

                    if (
                        !targetId ||
                        targetId === "#"
                    ) {
                        return;
                    }

                    const target =
                        document.querySelector(
                            targetId
                        );

                    if (!target) {
                        return;
                    }

                    event.preventDefault();

                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                }
            );

        }
    );
}


/* =========================================================
   BUTTON ANIMATION
========================================================= */

function enableButtonEffects() {

    document.querySelectorAll(
        "button, .button, .appointment-button, .appointment-submit"
    ).forEach(
        function (button) {

            button.addEventListener(
                "mousedown",
                function () {

                    button.classList.add(
                        "button-pressed"
                    );

                }
            );

            button.addEventListener(
                "mouseup",
                function () {

                    button.classList.remove(
                        "button-pressed"
                    );

                }
            );

            button.addEventListener(
                "mouseleave",
                function () {

                    button.classList.remove(
                        "button-pressed"
                    );

                }
            );

        }
    );
}


/* =========================================================
   SCROLL TO TOP
========================================================= */

function createScrollTopButton() {

    if (
        document.querySelector(
            ".scroll-top-button"
        )
    ) {
        return;
    }


    const button =
        document.createElement("button");


    button.className =
        "scroll-top-button";

    button.type =
        "button";

    button.innerHTML =
        "↑";

    button.setAttribute(
        "aria-label",
        "На початок сторінки"
    );


    document.body.appendChild(
        button
    );


    window.addEventListener(
        "scroll",
        function () {

            if (window.scrollY > 500) {

                button.classList.add(
                    "show"
                );

            } else {

                button.classList.remove(
                    "show"
                );
            }

        }
    );


    button.addEventListener(
        "click",
        function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }
    );
}


/* =========================================================
   PHONE LINKS
========================================================= */

function protectPhoneLinks() {

    document.querySelectorAll(
        'a[href^="tel:"]'
    ).forEach(
        function (link) {

            link.addEventListener(
                "click",
                function () {

                    console.log(
                        "Дзвінок:",
                        link.href
                    );

                }
            );

        }
    );
}


/* =========================================================
   FORM LOADING
========================================================= */

function enableFormLoading() {

    document.querySelectorAll(
        "form"
    ).forEach(
        function (form) {

            form.addEventListener(
                "submit",
                function () {

                    const button =
                        form.querySelector(
                            'button[type="submit"]'
                        );

                    if (!button) {
                        return;
                    }

                    if (
                        button.dataset.loading ===
                        "true"
                    ) {
                        return;
                    }

                    button.dataset.loading =
                        "true";

                    button.dataset.originalText =
                        button.innerHTML;

                    button.innerHTML =
                        "⏳ Надсилання...";

                }
            );

        }
    );
}


/* =========================================================
   FADE IN
========================================================= */

function enableScrollAnimations() {

    const elements =
        document.querySelectorAll(
            ".card, .review-card, .step, .doctor-card"
        );


    if (!elements.length) {
        return;
    }


    if (
        !("IntersectionObserver" in window)
    ) {
        return;
    }


    const observer =
        new IntersectionObserver(
            function (entries) {

                entries.forEach(
                    function (entry) {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.classList.add(
                                "visible"
                            );

                            observer.unobserve(
                                entry.target
                            );
                        }

                    }
                );

            },
            {
                threshold: 0.12
            }
        );


    elements.forEach(
        function (element) {

            observer.observe(
                element
            );

        }
    );
}


/* =========================================================
   GLOBAL INIT
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        setActivePage();

        enableSmoothScroll();

        enableButtonEffects();

        createScrollTopButton();

        protectPhoneLinks();

        enableFormLoading();

        enableScrollAnimations();

    }
);
