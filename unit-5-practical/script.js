
// Get the contact form
const contactForm = document.getElementById("contactForm");

// Handle form submission
contactForm.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get input values
    let name = document.getElementById("contactName").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    // Display response
    document.getElementById("response").textContent =
        "Thank you, " + name + "! Your message has been received.";

    // Clear form
    contactForm.reset();

});
