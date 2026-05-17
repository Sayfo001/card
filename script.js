const button = document.getElementById("toggleMode");

button.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        button.textContent = "☀️ وضع نهاري";
    } else {
        button.textContent = "🌙 وضع ليلي";
    }
});