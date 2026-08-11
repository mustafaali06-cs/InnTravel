const applyForm =
    document.getElementById("applyForm");

const applyButton =
    document.getElementById("applyButton");

const applyStatus =
    document.getElementById("applyStatus");


applyForm.addEventListener("submit", function(event) {

    event.preventDefault();


    // Show loading

    applyButton.disabled = true;

    applyButton.innerHTML =
        '<i class="fa-solid fa-spinner fa-spin"></i> Submitting...';


    applyStatus.className = "loading";

    applyStatus.textContent =
        "Please wait while we submit your application.";


    // Collect form data

    const formData =
        new FormData(applyForm);


    // Send to Formspree

    fetch("https://formspree.io/f/xzeprdal", {

        method: "POST",

        headers: {
            "Accept": "application/json"
        },

        body: formData

    })


    .then(function(response) {

        if (response.ok) {

            applyStatus.className =
                "success";

            applyStatus.textContent =
                "✓ Application submitted successfully! Our team will contact you soon.";

            applyForm.reset();

        }

        else {

            applyStatus.className =
                "error";

            applyStatus.textContent =
                "Failed to submit your application. Please try again.";

        }

    })


    .catch(function(error) {

        console.error(
            "Error submitting application:",
            error
        );

        applyStatus.className =
            "error";

        applyStatus.textContent =
            "An error occurred while submitting your application. Please try again.";

    })


    .finally(function() {

        applyButton.disabled = false;

        applyButton.innerHTML =
            "Submit Application";

    });

});