// ✅ Get selected course from previous page
const course = JSON.parse(localStorage.getItem("selectedCourse"));

const viewContainer = document.getElementById("courseView");

// ❌ If no course selected
if (!course) {
  viewContainer.innerHTML = "<h2>No course selected</h2>";
} else {

  // ✅ Dynamic content based on clicked course
  viewContainer.innerHTML = `
    <h1>${course.title}</h1>
    <img src="${course.img}" alt="${course.title}">

    <p><strong>Instructor:</strong> ${course.instructor}</p>
    <p><strong>Category:</strong> ${course.category}</p>
    <p><strong>Level:</strong> ${course.level}</p>
    <p><strong>Price:</strong> ${course.price}</p>

    <div class="overview">
      <h2>Course Overview</h2>
      <p>This course helps you learn ${course.title} from basics to advanced level.</p>
    </div>

    <div class="learn">
      <h2>What You'll Learn</h2>
      <ul>
        <li>Core concepts of ${course.category}</li>
        <li>Practical implementation</li>
        <li>Real-world applications</li>
      </ul>
    </div>

    <div class="instructor">
      <h2>Instructor</h2>
      <p><strong>${course.instructor}</strong></p>
      <p>Expert in ${course.category}</p>
    </div>

    <button id="enrollBtn">Enroll Now</button>
  `;

  // ✅ Navigate to enroll page
  document.getElementById("enrollBtn").addEventListener("click", () => {
    window.location.href = "enroll.html";
  });
}

// ✅ Search (optional)
document.getElementById("searchBtn")?.addEventListener("click", () => {
  const query = document.getElementById("searchInput").value.toLowerCase();
  if (!query) {
    alert("Please enter a search term.");
    return;
  }
  alert(`Searching for: ${query}`);
});