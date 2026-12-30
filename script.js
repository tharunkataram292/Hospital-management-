
// Get appointment form
const form = document.getElementById(
    "appointmentForm"
);

// Form submission
form.addEventListener("submit", function(event) {

    // Stop page refreshing
    event.preventDefault();

    // Get user details
    let name = document.getElementById("name").value;

    let email = document.getElementById("email").value;

    let phone = document.getElementById("phone").value;

    let department = document.getElementById("department").value;

    let date = document.getElementById("date").value;

    // Get today's date
    let today = new Date().toISOString().split("T")[0];

    // Validate appointment date
    if (date < today) {
        alert("Please select a future date.");
        return;
    }

    // Display confirmation
    document.getElementById("message").innerText =
        "Thank you " + name +
        "! Your appointment request for " +
        department + " on " + date +
        " has been received.";

    // Clear form
    form.reset();

});
