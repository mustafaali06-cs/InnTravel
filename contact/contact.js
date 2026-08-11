const contactForm =
    document.getElementById("contactForm");

const contactButton =
document.getElementById("contactSubmit");

const contactStatus =
document.getElementById("formStatus");


contactForm.addEventListener("submit", function(event) {

    event.preventDefault();


    // Show loading
    contactButton.disabled = true;

    contactButton.innerHTML =
        '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';


    contactStatus.className = "loading";

    contactStatus.textContent =
        "Please wait while we send your message.";

        const formData = new FormData(contactForm);

        fetch("https://formspree.io/f/maewoqjk", {
    method: "POST",
     headers: {
        "Accept": "application/json"
    },
    body: formData
})
    .then(response => {
        if (response.ok) {
            console.log("Message sent successfully!");
            contactStatus.className = "success";
            contactStatus.textContent = "Your message has been sent. Thank you!";
            contactForm.reset();
        } else {
            console.error("Message failed to send.");
            contactStatus.className = "error";
            contactStatus.textContent = "Failed to send message. Please try again later.";
        }
    })
    .catch(error => {
        console.error("Error sending message:", error);
        contactStatus.className = "error";
        contactStatus.textContent = "An error occurred while sending your message.";
    })
    .finally(() => {
        contactButton.disabled = false;
        contactButton.innerHTML = 'Send Message';
    });
});