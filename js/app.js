emailjs.init({
    publicKey: "QG2TndINAjZQ5yLrH",
});

const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const fullName = document.querySelector("#fullname").value.trim();
    const email = document.querySelector("#email").value.trim();
    const message = document.querySelector("#message").value.trim();

    if (fullName === "" || email === "" || message === "") {
        formFeedback.textContent = "Please fill in all fields.";
        return;
    }

   const templateParams = {
    name: fullName,
    email: email,
    message: message,
    time: new Date().toLocaleString(),
};

emailjs.send("service_plfp3ur", "template_9rfxur8", templateParams)
    .then(function(response) {
        formFeedback.textContent = "Message sent successfully!";
        contactForm.reset();
    })
    .catch(function(error) {
        formFeedback.textContent = "Message could not be sent. Please try again.";
        console.log("EmailJS error:", error);
    });
});

const themeToggle = document.querySelector("#theme-toggle");
const welcomeSection = document.querySelector("#welcome-section");
const contactSection = document.querySelector("#contact-section");

themeToggle.addEventListener("click", function() {
    document.body.classList.toggle("bg-slate-900");
    document.body.classList.toggle("text-white");
    welcomeSection.classList.toggle("text-white");
    contactSection.classList.toggle("text-white");
    const textElements = document.querySelectorAll(
    "#welcome-section h1, #welcome-section h2, #welcome-section p, #contact-section h1, #contact-section h2, #contact-section p, #contact-section label"
);

textElements.forEach(function(element) {
    element.classList.toggle("!text-white");
});

    welcomeSection.classList.toggle("bg-white");
    welcomeSection.classList.toggle("bg-slate-800");
    contactSection.classList.toggle("bg-white");
    contactSection.classList.toggle("bg-slate-800");

    themeToggle.innerHTML = document.body.classList.contains("bg-slate-900")
        ? '<i class="fa-solid fa-sun"></i>'
        : '<i class="fa-solid fa-moon"></i>';
});