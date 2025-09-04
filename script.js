// ===================== Sample Data =====================
const sampleDestinations = [
  { id: 1, name: "Udaipur Old City Walk", state: "Rajasthan", price: 1499, tags: ["Culture","Heritage"], img: "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?q=80&w=1200" },
  { id: 2, name: "Backwater Shikara", state: "Kerala", price: 2499, tags: ["Nature","Water"], img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200" },
  { id: 3, name: "Chorla Ghats Trail", state: "Goa", price: 1199, tags: ["Trek","Wildlife"], img: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=1200" },
  { id: 4, name: "Valley of Flowers Hike", state: "Uttarakhand", price: 3999, tags: ["Trek","Flora"], img: "https://images.unsplash.com/photo-1500534314210-9ed6f9e2b1f0?q=80&w=1200" },
];

const sampleExperiences = [
  { id: 10, name: "Homestay & Cooking", location: "Kochi", duration: "4 hrs", rating: 4.8, img: "https://images.unsplash.com/photo-1495197359483-d092478c170a?q=80&w=1200" },
  { id: 11, name: "Block Printing Workshop", location: "Jaipur", duration: "3 hrs", rating: 4.7, img: "https://images.unsplash.com/photo-1520975922299-5acb3f6b42b1?q=80&w=1200" },
  { id: 12, name: "Old Delhi Food Crawl", location: "Delhi", duration: "5 hrs", rating: 4.9, img: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1200" },
];

// ===================== DOM Elements =====================
const destGrid = document.getElementById("destGrid");
const expGrid = document.getElementById("expGrid");
const searchForm = document.getElementById("searchForm");
const yearSpan = document.getElementById("year");
const bookingCounter = document.querySelector(".booking-count");

yearSpan.textContent = new Date().getFullYear();

// ===================== Render Functions =====================
function renderDestinations(list) {
  destGrid.innerHTML = list.map(d => `
    <article class="card">
      <img class="thumb" src="${d.img}" alt="${d.name}">
      <div class="title">${d.name}</div>
      <div class="meta">${d.state} • ₹${d.price}</div>
      <div style="margin-top:8px">${d.tags.map(t=>`<span class="badge">${t}</span>`).join(" ")}</div>
      <button class="book-btn" data-id="${d.id}">Book Now</button>
    </article>
  `).join("");

  attachBookingEvents(); // Attach events after rendering
}

function renderExperiences(list) {
  expGrid.innerHTML = list.map(x => `
    <article class="card">
      <img class="thumb" src="${x.img}" alt="${x.name}">
      <div class="title">${x.name}</div>
      <div class="meta">${x.location} • ${x.duration} • ★ ${x.rating}</div>
      <button class="book-btn" data-id="${x.id}">Book Now</button>
    </article>
  `).join("");

  attachBookingEvents();
}

// ===================== Search =====================
searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const q = document.getElementById("q").value.toLowerCase().trim();
  const state = document.getElementById("state").value;
  const filtered = sampleDestinations.filter(d => {
    const matchesQ = !q || d.name.toLowerCase().includes(q) || d.tags.join(" ").toLowerCase().includes(q);
    const matchesState = !state || d.state === state;
    return matchesQ && matchesState;
  });
  renderDestinations(filtered);
});

// ===================== Contact Form =====================
document.getElementById("contactForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.currentTarget).entries());

  // If connected to backend (MERN API):
  // await fetch("http://localhost:4000/api/requests", { 
  //   method:"POST", headers:{ "Content-Type":"application/json" }, 
  //   body: JSON.stringify(data) 
  // });

  document.getElementById("contactMsg").textContent = "Thanks! We’ll email you a personalized itinerary within 24 hours.";
  e.currentTarget.reset();
});

// ===================== Booking System =====================
let bookingCount = 0;

function attachBookingEvents() {
  const bookBtns = document.querySelectorAll(".book-btn");
  bookBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      bookingCount++;
      bookingCounter.textContent = bookingCount;
      alert("Trip added to your bookings!");
    });
  });
}

// ===================== Initial Render =====================
renderDestinations(sampleDestinations);
renderExperiences(sampleExperiences);
