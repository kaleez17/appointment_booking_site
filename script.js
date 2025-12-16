const form = document.getElementById("appointmentForm");
const confirmation = document.getElementById("confirmation");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  // Get form values
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const note = document.getElementById("note").value;

  // Create message for WhatsApp (example)
  const message = `Appointment Booking:
Name: ${name}
Email: ${email}
Phone: ${phone}
Date: ${date}
Time: ${time}
Notes: ${note}`;

  // Open WhatsApp link to send to your number
  window.open(`https://wa.me/+916379953691?text=${encodeURIComponent(message)}`);

  // Show confirmation
  confirmation.classList.remove("hidden");

  // Reset form
  form.reset();
});
