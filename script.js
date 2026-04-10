const bookingForm = document.getElementById("bookingForm");
const formMessage = document.getElementById("formMessage");
const dateInput = document.getElementById("date");
const bookingList = document.getElementById("bookingList");
const STORAGE_KEY = "neatnest-bookings";

const today = new Date().toISOString().split("T")[0];
dateInput.min = today;

function loadBookings() {
  const savedBookings = localStorage.getItem(STORAGE_KEY);

  if (!savedBookings) {
    return [];
  }

  try {
    return JSON.parse(savedBookings);
  } catch (error) {
    return [];
  }
}

function saveBookings(bookings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
}

function renderBookings(bookings) {
  bookingList.innerHTML = "";

  if (bookings.length === 0) {
    bookingList.innerHTML =
      '<li class="empty-booking">No booking requests yet.</li>';
    return;
  }

  bookings.forEach(function (booking) {
    const item = document.createElement("li");
    item.innerHTML =
      "<strong>" +
      booking.name +
      " - " +
      booking.service +
      "</strong><span>Date: " +
      booking.date +
      "</span>";
    bookingList.appendChild(item);
  });
}

let bookings = loadBookings();
renderBookings(bookings);

bookingForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const service = document.getElementById("service").value;
  const date = document.getElementById("date").value;

  if (!name || !email || !service || !date) {
    formMessage.textContent =
      "Please fill in all required fields before submitting.";
    formMessage.style.color = "#b24c3c";
    return;
  }

  formMessage.textContent =
    "Booking request submitted successfully. Our team will contact you soon.";
  formMessage.style.color = "#1f5c4a";

  const newBooking = {
    name: name,
    service: service,
    date: date,
  };

  bookings.unshift(newBooking);
  bookings = bookings.slice(0, 3);
  saveBookings(bookings);
  renderBookings(bookings);

  bookingForm.reset();
  dateInput.min = today;
});
