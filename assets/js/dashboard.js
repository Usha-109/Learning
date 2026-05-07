// Example dynamic data
const dashboardData = {
  inProgress: [
    {
      title: "Introduction to Data Science",
      instructor: "Dr. Eleanor Harper",
      progress: 60,
      img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c"
    }
  ],
  completed: [
    {
      title: "Advanced Machine Learning",
      instructor: "Dr. Eleanor Harper",
      progress: 100,
      img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c"
    }
  ]
};

// Render dashboard dynamically
const dashboardSection = document.getElementById("dashboardSection");
dashboardSection.innerHTML = `
  <h1>My Learning</h1>
  <h2>In Progress</h2>
  ${dashboardData.inProgress.map(course => `
    <div class="course-card">
      <img src="${course.img}" alt="${course.title}">
      <div class="course-info">
        <h3>${course.title}</h3>
        <p><strong>Instructor:</strong> ${course.instructor}</p>
        <div class="progress-bar">
          <div class="progress-fill" style="width:${course.progress}%"></div>
        </div>
        <p>${course.progress}% completed</p>
        <button class="continueBtn">Continue Learning</button>
      </div>
    </div>
  `).join("")}
  <h2>Completed</h2>
  ${dashboardData.completed.map(course => `
    <div class="course-card">
      <img src="${course.img}" alt="${course.title}">
      <div class="course-info">
        <h3>${course.title}</h3>
        <p><strong>Instructor:</strong> ${course.instructor}</p>
        <div class="progress-bar">
          <div class="progress-fill" style="width:${course.progress}%"></div>
        </div>
        <p>${course.progress}% completed</p>
        <button class="certificateBtn">View Certificate</button>
      </div>
    </div>
  `).join("")}
`;

// Button functionality
document.querySelectorAll(".continueBtn").forEach(btn => {
  btn.addEventListener("click", () => {
    alert("Continuing your course...");
    window.location.href = "mylearning.html"; // link to course view
  });
});

document.querySelectorAll(".certificateBtn").forEach(btn => {
  btn.addEventListener("click", () => {
    alert("Opening your certificate...");
    window.location.href = "certificate.html"; // link to certificate page
  });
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
