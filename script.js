document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("successMessage").textContent =
        "Form Submitted Successfully!";

    this.reset();
});