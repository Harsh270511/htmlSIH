// Tourism Website JS
let bookingCount = 0;

// Select all book buttons
const bookBtns = document.querySelectorAll(".book-btn");
const bookingCounter = document.querySelector(".booking-count");

bookBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    bookingCount++;
    bookingCounter.textContent = bookingCount;
    alert("Trip added to your bookings!");
  });
});
