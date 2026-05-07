// Dynamic category data
const categoriesData = [
  {
    title: "Technology",
    text: "Explore the latest in software development, data science, and more.",
    img: "images/Depth 7, Frame 6.jpg"
  },
  {
    title: "Design",
    text: "Discover courses in UI/UX, graphic design, and product design.",
    img: "images/Depth 7, Frame 7.jpg"
  },
  {
    title: "Business",
    text: "Learn about entrepreneurship, marketing, and finance.",
    img: "images/Depth 7, Frame 8.jpg"
  },
  {
    title: "Personal Development",
    text: "Enhance your communication, leadership, and time management skills.",
    img: "images/Depth 7, Frame 9.jpg"
  },
  {
    title: "Academic / Student Courses",
    text: "Find courses to support your academic studies and career goals.",
    img: "images/Depth 7, Frame 0.jpg"
  }
];

// Render categories dynamically
const container = document.getElementById("categoriesContainer");
categoriesData.forEach(cat => {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <img src="${cat.img}" alt="${cat.title}">
    <h3>${cat.title}</h3>
    <p>${cat.text}</p>
  `;
  container.appendChild(card);
});

// Explore Courses button functionality
document.getElementById("exploreBtn").addEventListener("click", () => {
  window.location.href = "courses.html";
});

// Search functionality in header
document.getElementById("searchBtn").addEventListener("click", () => {
  const query = document.getElementById("searchInput").value.toLowerCase();
  if (!query) {
    alert("Please enter a search term.");
    return;
  }
  alert(`Searching for: ${query}`);
});
