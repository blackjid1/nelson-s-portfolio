// ==============================
// DARK MODE
// ==============================

const themeToggle = document.getElementById("theme-toggle");
const body = document.body;
const icon = themeToggle.querySelector("i");

// Load saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    body.classList.add("dark");
    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");
}

// Toggle theme
themeToggle.addEventListener("click", () => {

    body.classList.toggle("dark");

    if (body.classList.contains("dark")) {

        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");

        localStorage.setItem("theme", "dark");

    } else {

        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");

        localStorage.setItem("theme", "light");

    }

});

// ==============================
// SMOOTH COLOR TRANSITION
// ==============================

document.querySelectorAll("*").forEach(element => {
    element.style.transition =
        "background-color .4s ease, color .4s ease, border-color .4s ease";
});