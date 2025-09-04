
// ✅ Working image links mapped to each place (Wikimedia Commons)
// Tip: you can add more later using the same Special:FilePath pattern.
const sampleDestinations = [
  {
    id: 1,
    name: "Udaipur City Palace",
    state: "Rajasthan",
    price: 1499,
    tags: ["Culture","Heritage"],
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/City%20palace%20-%20Udaipur.jpg"
  },
  {
    id: 2,
    name: "Alleppey Backwater Houseboat",
    state: "Kerala",
    price: 2499,
    tags: ["Nature","Water"],
    img: "https://lp-cms-production.imgix.net/2019-06/GettyImages-477678650_high.jpg?fit=crop&q=40&sharp=10&vib=20&auto=format&ixlib=react-8.6.4"
  },
  {
    id: 3,
    name: "Chorla Ghats Trail",
    state: "Goa",
    price: 1199,
    tags: ["Trek","Wildlife"],
    img: "https://tse4.mm.bing.net/th/id/OIP.YLtKMB3EtmoYboQ-yaEPvAHaNK?rs=1&pid=ImgDetMain&o=7&rm=3"
  },
  {
    id: 4,
    name: "Valley of Flowers",
    state: "Uttarakhand",
    price: 3999,
    tags: ["Trek","Flora"],
    img: "https://images.prismic.io/indiahike/226b9030-85aa-4032-a0a0-1562d697ff53_ValleyOfFlowers+-+Pavan+Jain+-+Blooming+flowers+of+the+valley.jpg?auto=compress,format"
  },
  {
    id: 5,
    name: "India Gate",
    state: "Delhi",
    price: 0,
    tags: ["Landmark","City"],
    img: "https://thumbs.dreamstime.com/b/india-gate-night-illuminated-view-new-delhi-259094162.jpg"
  },
  {
    id: 6,
    name: "Mysore Palace",
    state: "Karnataka",
    price: 1399,
    tags: ["Architecture","Heritage"],
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Mysore%20palace%20illuminated.jpg"
  },
  {
    id: 7,
    name: "Lakshman Jhula",
    state: "Uttarakhand",
    price: 799,
    tags: ["Spiritual","River"],
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Lakshman%20jhula%2C%20Rishikesh%202.jpg"
  },
  {
    id: 8,
    name: "Hawa Mahal",
    state: "Rajasthan",
    price: 999,
    tags: ["Architecture","City"],
    img: "https://cdn.getyourguide.com/image/format=auto,fit=crop,gravity=auto,quality=60,width=620,height=400,dpr=2/tour_img/0fbad54de9a8f88abd54fde9dfaf428e41d4e54b81bbd58a213389595a243b0f.png"
  },
  {
    id: 9,
    name: "Golden Temple",
    state: "Punjab",
    price: 0,
    tags: ["Spiritual","City"],
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Golden%20Temple%2C%20Amritsar.jpeg"
  },
  {
    id: 10,
    name: "Gurudongmar Lake",
    state: "Sikkim",
    price: 3499,
    tags: ["Mountains","Lake"],
    img: "https://tse1.mm.bing.net/th/id/OIP.O1Y__aJYjYgHQ3zw6ocRxwHaEK?rs=1&pid=ImgDetMain&o=7&rm=3"
  },
  {
    id: 11,
    name: "Dal Lake Shikara",
    state: "Jammu & Kashmir",
    price: 1799,
    tags: ["Lake","Boating"],
    img: "https://tse1.mm.bing.net/th/id/OIP.UujUtEum7R1nzY4kkLENAAHaE8?rs=1&pid=ImgDetMain&o=7&rm=3"
  },
  {
    id: 12,
    name: "Pangong Lake",
    state: "Ladakh",
    price: 4299,
    tags: ["Mountains","Lake"],
    img: "https://commons.wikimedia.org/wiki/Special:FilePath/Pangong%20lake.jpg"
  },
  {
    id: 13,
    name: "Radhanagar Beach",
    state: "Andaman & Nicobar",
    price: 2999,
    tags: ["Beach","Island"],
    img: "https://thumbs.dreamstime.com/b/sunset-radhanagar-beach-havelock-island-andaman-nicobar-islands-india-perfect-destination-vacation-134372010.jpg"
  },
  {
    id: 14,
    name: "Calangute Beach",
    state: "Goa",
    price: 1299,
    tags: ["Beach","Relax"],
    img: "https://thumbs.dreamstime.com/b/india-goa-beach-sunset-40768228.jpg"
  },
  {
    id: 15,
    name: "Jim Corbett National Park",
    state: "Uttarakhand",
    price: 3199,
    tags: ["Wildlife","Safari"],
    img: "https://www.holidify.com/images/bgImages/CORBETT-NATIONAL-PARK.jpg"
  },
  {
    id: 16,
    name: "Umiam Lake",
    state: "Meghalaya",
    price: 1899,
    tags: ["Lake","Hills"],
    img: "https://c8.alamy.com/comp/T2DHAT/beautiful-umiam-lake-in-shillong-meghalaya-india-T2DHAT.jpg"
  },
  {
    id: 17,
    name: "Loktak Lake",
    state: "Manipur",
    price: 2299,
    tags: ["Lake","Nature"],
    img: "https://static2.tripoto.com/media/filter/nl/img/645020/TripDocument/1558023737_loktak_lakemanipurindia_01.jpg"
  },
  {
    id: 18,
    name: "Lambasingi Viewpoint",
    state: "Andhra Pradesh",
    price: 1599,
    tags: ["Hills","Fog"],
    img: "https://tse4.mm.bing.net/th/id/OIP.YinQHJiqmysz6A0ZYgsVQQHaD4?rs=1&pid=ImgDetMain&o=7&rm=3"
  },
  {
  id: 19,
  name: "Triveni Sangam, Prayagraj",
  state: "Uttar Pradesh",
  price: 1599,
  tags: ["Spiritual","River","Pilgrimage"],
  img: "https://tse4.mm.bing.net/th/id/OIP.H4Bl84fmb71l7526oksdwQHaCe?rs=1&pid=ImgDetMain&o=7&rm=3"
}

];

//Hotel section started



const sampleExperiences = [
  { id: 10, name: "Homestay & Cooking", location: "Kochi", duration: "4 hrs", rating: 4.8, img: "https://images.unsplash.com/photo-1495197359483-d092478c170a?q=80&w=1200" },
  { id: 11, name: "Block Printing Workshop", location: "Jaipur", duration: "3 hrs", rating: 4.7, img: "https://odysseymagazine.com/wp-content/uploads/2024/06/fabric-block-printing-workshop-jaipur.jpg" },
  { id: 12, name: "Old Delhi Food Crawl", location: "Delhi", duration: "5 hrs", rating: 4.9, img: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1200" },
];

const destGrid = document.getElementById("destGrid");
const expGrid = document.getElementById("expGrid");
const searchForm = document.getElementById("searchForm");
const yearSpan = document.getElementById("year");
yearSpan.textContent = new Date().getFullYear();

function renderDestinations(list) {
  destGrid.innerHTML = list.map(d => `
    <article class="card">
      <img class="thumb" src="${d.img}" alt="${d.name}">
      <div class="title">${d.name}</div>
      <div class="meta">${d.state} • ₹${d.price}</div>
      <div style="margin-top:8px">${d.tags.map(t=>`<span class="badge">${t}</span>`).join(" ")}</div>
    </article>
  `).join("");
}

function renderExperiences(list) {
  expGrid.innerHTML = list.map(x => `
    <article class="card">
      <img class="thumb" src="${x.img}" alt="${x.name}">
      <div class="title">${x.name}</div>
      <div class="meta">${x.location} • ${x.duration} • ★ ${x.rating}</div>
    </article>
  `).join("");
}

renderDestinations(sampleDestinations);
renderExperiences(sampleExperiences);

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

document.getElementById("contactForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.currentTarget).entries());
  // If you connect the MERN API, POST here:
  // await fetch("http://localhost:4000/api/requests", { method:"POST", headers:{ "Content-Type":"application/json" }, body: JSON.stringify(data) });
  document.getElementById("contactMsg").textContent = "Thanks! We’ll email you a personalized itinerary within 24 hours.";
  e.currentTarget.reset();
});
