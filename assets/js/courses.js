// ================= DATA =================
const coursesData = [
  { title: "Introduction to Data Science", instructor: "Dr. Emily Carter", category: "Technology", level: "Beginner", price: "Paid", img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=250&fit=crop" },
  { title: "Web Development Fundamentals", instructor: "Mr. David Lee", category: "Technology", level: "Beginner", price: "Free", img: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&h=250&fit=crop" },
  { title: "Digital Marketing Strategies", instructor: "Ms. Olivia Chen", category: "Business", level: "Intermediate", price: "Paid", img: "https://images.unsplash.com/photo-1508830524289-0adcbe822b40?w=400&h=250&fit=crop" },
  { title: "Graphic Design Essentials", instructor: "Mr. Ethan Clark", category: "Design", level: "Beginner", price: "Free", img: "https://images.unsplash.com/photo-1503602642458-232111445657?w=400&h=250&fit=crop" },
  { title: "Financial Accounting Basics", instructor: "Ms. Sophia Green", category: "Business", level: "Beginner", price: "Paid", img: "https://images.unsplash.com/photo-1554224154-22dec7ec8818?w=400&h=250&fit=crop" },
  { title: "Leadership Skills", instructor: "Mr. John Smith", category: "Personal Development", level: "Advanced", price: "Paid", img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=250&fit=crop" },
  { title: "Academic Writing", instructor: "Dr. Anna Brown", category: "Academic", level: "Intermediate", price: "Free", img: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&h=250&fit=crop" },
  { title: "Machine Learning Basics", instructor: "Dr. Kevin White", category: "Technology", level: "Intermediate", price: "Paid", img: "images/Depth 7, Frame 2.jpg" },
  { title: "UI/UX Design Principles", instructor: "Ms. Laura Green", category: "Design", level: "Advanced", price: "Paid", img: "images/Depth 6, Frame 1.jpg" },
  { title: "Entrepreneurship 101", instructor: "Mr. Michael Brown", category: "Business", level: "Beginner", price: "Free", img: "https://images.unsplash.com/photo-1556740758-90de374c12ad?w=400&h=250&fit=crop" }
];

let currentPage = 1;
const itemsPerPage = 5;

function renderCourses() {
  const container = document.getElementById("coursesContainer");
  container.innerHTML = "";

  const category = document.getElementById("filterCategory").value;
  const level = document.getElementById("filterLevel").value;
  const price = document.getElementById("filterPrice").value;

  let filtered = coursesData.filter(c =>
    (!category || c.category === category) &&
    (!level || c.level === level) &&
    (!price || c.price === price)
  );

  const totalPages = Math.ceil(filtered.length / itemsPerPage) || 1;
  if (currentPage > totalPages) currentPage = totalPages;

  const start = (currentPage - 1) * itemsPerPage;
  const pageData = filtered.slice(start, start + itemsPerPage);

  pageData.forEach(course => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${course.img}">
      <h3>${course.title}</h3>
      <p>${course.instructor}</p>
      <p>${course.category}</p>
      <p>${course.level}</p>
      <p>${course.price}</p>
      <button class="viewBtn">View Details</button>
    `;

    card.querySelector(".viewBtn").onclick = () => {
      localStorage.setItem("selectedCourse", JSON.stringify(course));
      window.location.href = "view.html";
    };

    container.appendChild(card);
  });

  document.getElementById("pageInfo").textContent =
    filtered.length ? `Page ${currentPage} of ${totalPages}` : "No results";
}

document.getElementById("prevBtn").onclick = () => {
  if (currentPage > 1) {
    currentPage--;
    renderCourses();
  }
};

document.getElementById("nextBtn").onclick = () => {
  currentPage++;
  renderCourses();
};

renderCourses();