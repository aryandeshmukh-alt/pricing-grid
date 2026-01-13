const priceToggle = document.getElementById("priceToggle");
const themeToggle = document.getElementById("themeToggle");
const prices = document.querySelectorAll(".price");
const cards = document.querySelectorAll(".card");

let yearly = false;

/* Price toggle */
priceToggle.onclick = () => {
    yearly = !yearly;
    prices.forEach(p => {
        p.textContent = "$" + (yearly ? p.dataset.year : p.dataset.month);
    });
    priceToggle.textContent = yearly ? "Monthly" : "Yearly";
};

/* Theme toggle */
themeToggle.onclick = () => {
    document.body.classList.toggle("light");
    document.body.classList.toggle("dark");

    themeToggle.textContent =
        document.body.classList.contains("light")
            ? "Dark Mode"
            : "Light Mode";
};

/* Plan selection */
cards.forEach(card => {
    card.querySelector(".select-btn").onclick = () => {
        cards.forEach(c => c.classList.remove("selected"));
        card.classList.add("selected");
    };
});
